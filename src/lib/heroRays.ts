// Gold light rays behind the Hero: the "God Rays" shader from Paper Shaders
// (@paper-design/shaders, Apache 2.0), mounted by hand. Their own ShaderMount
// injects a <style> element, which this site's CSP blocks, and runs at the
// display's refresh rate; this one needs no styles and draws at 30 fps.
//
// It stops while the Hero is off screen or the tab is hidden, and draws a
// single still frame with reduced motion (or with the animations switched
// off). Without WebGL2 nothing is added and the CSS gradient underneath stays.

import {
  getShaderColorFromString as color,
  getShaderNoiseTexture,
  godRaysFragmentShader,
} from "@paper-design/shaders";

// All the fragment shader needs from here is the position, with 0 at the
// source of the light and one unit per longest side.
const VERT = `#version 300 es
layout(location = 0) in vec4 a_position;
uniform vec2 u_box;
uniform float u_offsetY;
out vec2 v_objectUV;
void main() {
  gl_Position = a_position;
  v_objectUV = a_position.xy * 0.5 * u_box + vec2(0.0, u_offsetY);
}`;

export interface HeroRays {
  destroy(): void;
}

const COLORS = ["#8a6a1cc4", "#c9a22796", "#efd6836e", "#fff1bd33"];

const LOOK = {
  u_colorBack: color("#0b0904"),
  u_colorBloom: color("#d9ad3c"),
  u_bloom: 0.3,
  u_intensity: 0.45,
  u_density: 0.15,
  u_spotty: 0.1,
  u_midSize: 0.34,
  u_midIntensity: 0.55,
};

const SPEED = 0.25;
const FRAME_MS = 1000 / 30;
// Where the animation clock starts; also the frame shown when it is still.
const FIRST_FRAME_S = 14;
// The rays are soft, so they are drawn below screen resolution and stretched.
const MAX_PIXELS = 640_000;

function compile(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  // As in Paper's own mount: highp, or the noise bands on some phones.
  gl.shaderSource(shader, src.replace(/precision\s+mediump\s+float/g, "precision highp float"));
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function createHeroRays(container: HTMLElement): HeroRays | null {
  const noise = getShaderNoiseTexture();
  if (!noise) return null;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    display: "block",
    pointerEvents: "none",
    opacity: "0",
  });

  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, godRaysFragmentShader);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uTime = at("u_time");
  const uBox = at("u_box");
  const uOffsetY = at("u_offsetY");

  for (const [name, value] of Object.entries(LOOK)) {
    if (Array.isArray(value)) gl.uniform4fv(at(name), value);
    else gl.uniform1f(at(name), value);
  }
  gl.uniform4fv(at("u_colors"), COLORS.flatMap((hex) => color(hex)));
  gl.uniform1f(at("u_colorsCount"), COLORS.length);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let destroyed = false;
  let ready = false;
  let visible = true;
  let rafId = 0;
  let last = 0;
  let time = FIRST_FRAME_S;

  function draw() {
    if (!gl || !ready || destroyed) return;
    gl.uniform1f(uTime, time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function tick(now: number) {
    rafId = requestAnimationFrame(tick);
    const elapsed = now - last;
    if (elapsed < FRAME_MS - 1) return;
    last = now;
    time += (Math.min(elapsed, 100) / 1000) * SPEED;
    draw();
  }

  function update() {
    const run = ready && !destroyed && visible && !document.hidden && !still.matches;
    if (run && !rafId) {
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    } else if (!run && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function resize() {
    if (!gl || destroyed) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w < 2 || h < 2) return;
    const scale = Math.min(1, Math.sqrt(MAX_PIXELS / (w * h)));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const side = Math.max(w, h);
    gl.uniform2f(uBox, w / side, h / side);
    // The light comes from behind the big wordmark, near the top. Coordinates
    // are in units of the longest side, so the offset depends on the shape.
    gl.uniform1f(uOffsetY, -0.34 * (h / side));
    draw();
  }

  const resizeObserver = new ResizeObserver(resize);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    update();
  });

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    update();
    resizeObserver.disconnect();
    viewObserver.disconnect();
    document.removeEventListener("visibilitychange", update);
    still.removeEventListener("change", update);
    canvas.removeEventListener("webglcontextlost", destroy);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  }

  function start() {
    if (!gl || destroyed || ready || !noise) return;
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, noise);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.uniform1i(at("u_noiseTexture"), 0);
    ready = true;
    container.appendChild(canvas);
    resize();
    resizeObserver.observe(container);
    viewObserver.observe(container);
    document.addEventListener("visibilitychange", update);
    still.addEventListener("change", update);
    if (!still.matches) canvas.style.transition = "opacity 0.6s ease";
    void canvas.offsetWidth; // so the transition starts from opacity 0
    canvas.style.opacity = "1";
    update();
  }

  canvas.addEventListener("webglcontextlost", destroy);
  if (noise.complete && noise.naturalWidth > 0) start();
  else {
    noise.addEventListener("load", start, { once: true });
    noise.addEventListener("error", destroy, { once: true });
  }

  return { destroy };
}
