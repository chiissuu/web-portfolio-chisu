// Registry of the tools that live in their own file. Every other `.js` file in
// this folder is one tool: it adds its card to the home and `/tools/`, its two
// pages to the sitemap and its icon, without touching any shared file.
//
// A tool file exports by default:
//   slug    folder name of its pages (src/pages/tools/<slug>/ and /en/…)
//   order   position among the cards
//   icon    inner SVG of the card icon (viewBox 0 0 120 120)
//   card    { es, en } — a ToolItem without `art` and `href`; `group` is the
//           row of /tools/ and `short` the line under the name
//   page    { es, en } — the texts of the tool's own page
const modules = import.meta.glob(["./*.js", "!./index.js"], { eager: true });
const tools = Object.values(modules)
  .map((module) => module.default)
  .sort((a, b) => a.order - b.order);

const pathOf = (tool) => `/tools/${tool.slug}/`;

/** Cards of one language, in the shape of `ToolItem`. */
export const toolCards = (locale) =>
  tools.map((tool) => ({
    ...tool.card[locale],
    art: tool.slug,
    href: locale === "es" ? pathOf(tool) : `/en${pathOf(tool)}`,
  }));

/** Spanish (root) paths, for the sitemap. */
export const toolPaths = tools.map(pathOf);

export const toolIcons = Object.fromEntries(tools.map((tool) => [tool.slug, tool.icon]));
