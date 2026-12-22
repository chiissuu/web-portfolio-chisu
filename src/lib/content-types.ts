// ============================================================================
// Site content types
//
// `src/content/site.js` is a single plain, unchecked JS module
// (`export const content = {...}`) and every page/section component in this
// app receives the SAME object as its `t` prop (see `src/pages/index.astro`:
// `import { content as t } from "../content/site.js"`, then
// `<HeroExperience t={t} />`, `<AboutSection t={t} />`, etc. — always the
// same `t`, never a hand-built subset).
//
// To avoid re-declaring the same field shapes under a different name in
// every component, each sub-shape below is defined exactly once, named
// after the real `site.js` key it mirrors, and every component-level
// `*Content` alias below is composed from those shared pieces (via direct
// reuse or `Pick<>`) rather than a fresh, parallel interface.
// ============================================================================

// ---- SEO ------------------------------------------------------------------

export interface SeoContent {
  title: string;
  description: string;
}

// ---- Navigation -------------------------------------------------------------
// `nav` has 7 keys in `site.js`. Two different subsets of it are consumed:
// the hero (full hero nav + compact nav + mobile nav, 6 keys — no `faq`)
// and `SimpleNav.astro` (5 keys — no `home`, no `faq`). Both are `Pick<>`s
// of this one interface instead of separate hand-typed shapes.
export interface NavigationContent {
  home: string;
  about: string;
  contact: string;
  projects: string;
  services: string;
  tools: string;
  faq: string;
}

// Widened to include `faq` — the sidebar's own nav list (built inside
// `HeroExperience.astro`, independent from the hero's own top nav) now has
// a 7th FAQ entry. The hero's own top nav / mobile nav still only ever
// read the original 6 keys, so this addition is additive and doesn't
// change what they render.
export type HeroNavigationContent = Pick<
  NavigationContent,
  "home" | "about" | "contact" | "projects" | "services" | "tools" | "faq"
>;

// ---- Hero -------------------------------------------------------------------

export interface HeroMetric {
  value: string;
  label: string;
}

export interface HeroContent {
  /** Giant 5-letter display wordmark ("CHISU"), rendered only in the hero
   * as a decorative visual layer — NOT the site's real name. Independent
   * from `siteName`; never derive one from the other. */
  displayWordmark: string;
  /** The actual site/brand name ("CHIISSUU") — the accessible name of the
   * hero→sidebar crossfade and anywhere the real name (not the stylized
   * hero mark) is needed. No longer used for the sidebar's boxed brand
   * mark — see `sidebarMark`. */
  siteName: string;
  /** Dedicated text for the sidebar's boxed brand mark ("CHISU®") —
   * deliberately independent from `displayWordmark` (hero's giant
   * decorative word) and `siteName` (full brand name used elsewhere).
   * Never derive one from the others. */
  sidebarMark: string;
  // NOTE: `site.js` declares this as a plain (non-`as const`) array literal,
  // so TypeScript infers it as `string[]`, not a 3-tuple — a tuple type here
  // would make `t={t}` at the `<HeroExperience t={t} />` call site fail with
  // "Target requires 3 element(s) but source may have fewer" even though
  // the real data always has exactly 3 entries. `t.hero.title[0..2]` (the
  // only access pattern this component uses) types identically either way.
  title: readonly string[];
  primaryCta: string;
  secondaryCta: string;
  imageAlt: string;
  /** Button that turns the site animations on or off (see
   * `public/motion-init.js`). `on`/`off` are the state words shown after
   * `label`; `aria` is the accessible name of the button. */
  motion: { label: string; on: string; off: string; aria: string; toastOn: string; toastOff: string };
  /** Language switch (ES | EN): `label` names the group; `toEs`/`toEn` are the
   * accessible names of the link that goes to each language's version. */
  language: { label: string; toEs: string; toEn: string };
  /** Accessible names of the mobile menu button. */
  menu: { open: string; close: string };
  tagline: string;
  metrics: readonly HeroMetric[];
  chips: readonly string[];
  /** Short secondary personal note shown bottom-left in the hero (desktop
   * composition only), separate from `tagline` (bottom-right). No card,
   * no background — plain text, 2-3 lines max. */
  personalNote: string;
  /** Short summary of the About section, shown instead of `personalNote` on phones. */
  personalNoteShort: string;
  /** Touch screens: says that pressing and holding moves the background. */
}

/** `AimTrainer.astro`, the mini-game opened from the menu and the footer. */
export interface AimContent {
  launch: string;
  title: string;
  close: string;
  intro: string;
  start: string;
  again: string;
  time: string;
  hits: string;
  misses: string;
  accuracy: string;
  board: string;
  target: string;
  empty: string;
  result: string;
  record: string;
  best: string;
}

/** `HeroExperience.astro`'s full `Props.t` shape — the wordmark/nav/portrait/
 * title/metrics/chips/actions markup reads `t.nav` and `t.hero`; the
 * scroll-revealed compact sidebar additionally reads the social links out
 * of `t.contact` (reusing `ContactLinks`, not a new duplicate shape) so it
 * never has to hardcode text that already exists in `site.js`. */
export interface HeroExperienceContent {
  nav: HeroNavigationContent;
  hero: HeroContent;
  contact: Pick<ContactContent, "links">;
  aim: Pick<AimContent, "launch">;
}

/** `SimpleNav.astro` (used on the `/servicios` and `/tools` sub-pages) only
 * reads 5 of the 7 nav keys — it renders its own "home" link via
 * `withBase("/")` rather than `t.nav.home`. */
export interface SimpleNavContent {
  nav: Pick<HeroNavigationContent, "home" | "about" | "contact" | "projects" | "services" | "tools">;
  hero: { language: HeroContent["language"] };
}

// ---- About ------------------------------------------------------------------
// Composition: authored biography / categorized work stack.
// Every shape below mirrors its field in site.js.

/** A single skill entry: `[name, iconFileName]`. Icon is `null` when the
 * skill has no matching icon asset. */
export type SkillItem = (string | null)[];

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

/** Section heading and authored introduction paragraphs, in source order. */
export interface AboutMeCopy {
  title: string;
  /** Original transparent PNG and its visible bounds, cropped only by CSS. */
  titleImage?: {
    src: string;
    width: number;
    height: number;
    crop: { x: number; y: number; width: number; height: number };
  };
  groupLabels: { intro: string; difference: string };
  closingPhrase: string;
  /** Link shown under the closing phrase, towards the projects section. */
  projectsCta: { label: string; href: string };
  paragraphs: readonly string[];
  /** Exact phrases to decorate; paragraphs remain the source of the wording. */
  accents: {
    strong: readonly string[];
    emojis: readonly { text: string; symbol: string }[];
    location: string;
    flags: readonly { text: string; country: string }[];
    links: readonly { text: string; href: string }[];
  };
}

export interface AboutContent {
  aboutMe: AboutMeCopy;
  skillsTitle: string;
  skillGroups: SkillGroup[];
}

export interface AboutSectionContent {
  about: AboutContent;
}

// ---- Projects -----------------------------------------------------------------

export interface ProjectItem {
  id: string;
  category: string;
  tags: string[];
  title: string;
  description: string;
  /** Illustration motif of the card (see ProjectArt.astro). */
  art?: string;
  /** Key of its sheet in src/content/project-details.js and of its address. */
  slug?: string;
  /** A headline figure shown big on the card. */
  metric?: { value: string; label: string };
  /** Short state shown after the category ("In progress"); empty when there is none to show. */
  status: string;
  /** Repository or live page; without it the card is not a link. */
  href?: string;
}

/** Transparent PNG/WebP used as a section heading. Its visible bounds are cropped
 * by CSS only; `title` stays as the accessible heading text. */
export interface TitleImage {
  src: string;
  width: number;
  height: number;
  crop: { x: number; y: number; width: number; height: number };
}

export interface ProjectsContent {
  eyebrow: string;
  title: string;
  titleImage?: TitleImage;
  note: string;
  /** Phrases of `note` set in bold. */
  noteStrong?: string[];
  /** Last item of the row: a link to the rest of the work. */
  moreLabel: string;
  moreHref: string;
  /** Names of the row's arrow buttons and of the row itself (shown when the
   * animations are off and the row is a plain scrollable strip). */
  railNav: { label: string; prev: string; next: string };
  items: ProjectItem[];
}

export interface ProjectsSectionContent {
  projects: ProjectsContent;
}

// ---- Services -------------------------------------------------------------------
// `services` is read from three different components (`ServicesTeaser` on
// the home page, `ServicesPageContent` + `ServicesForm` on `/servicios`) —
// all three receive the identical `t.services` object, so they share one
// `ServicesSectionContent` Props alias instead of three narrower ones.

export interface ServiceArticle {
  title: string;
  text: string;
  tags: string[];
  /** Illustration motif of the home card: flow | web | audit (see ServiceArt.astro). */
  art?: string;
}

export interface ServicesFormFields {
  name: string;
  email: string;
  company: string;
  serviceType: string;
  serviceOptions: string[];
  budget: string;
  timeline: string;
  problem: string;
  message: string;
}

export interface ServicesFormCopy {
  title: string;
  submitIdle: string;
  submitLoading: string;
  submitSuccess: string;
  submitError: string;
  fields: ServicesFormFields;
}

export interface ServicesPage {
  eyebrow: string;
  title: string;
  intro: string;
  articles: ServiceArticle[];
  form: ServicesFormCopy;
}

export interface ServicesContent {
  eyebrow: string;
  title: string;
  intro: string;
  items: string[];
  cta: string;
  page: ServicesPage;
}

export interface ServicesSectionContent {
  services: ServicesContent;
}

// ---- Tools --------------------------------------------------------------------
// Same reasoning as Services: `ToolsTeaser` and `ToolsPageContent` both
// receive the identical `t.tools` object.

export interface ToolItem {
  title: string;
  status: string;
  text: string;
  tags: string[];
  cta: string;
  /** Stage of the tool: `available` | `building` | `soon`. A fixed key (not the
   * label) so the home catalog can colour and filter by it; `status` stays the
   * human label in each language. */
  state: string;
  /** Group of the tool (label in each language). The home catalog builds its
   * filter chips from the distinct values, so a new category needs no code. */
  category: string;
  /** Shown first and wide in the home catalog. */
  featured?: boolean;
  /** Icon motif of the card: video | image | social (see ToolArt.astro). */
  art?: string;
  /** Relative path (no BASE_URL prefix — `ToolsPageContent.astro` applies
   * `withBase()` itself, same as every other internal link in this project)
   * to the tool's own page. Omitted for placeholder/"coming soon" tools
   * that don't have a real page yet — those render `cta` as inert text
   * instead of a link. */
  href?: string;
}

export interface ToolsPage {
  /** Metadata of the `/tools/` page that lists every tool. */
  seo: SeoContent;
  eyebrow: string;
  title: string;
  intro: string;
  /** "Back to all tools" link shown on each tool's own page. */
  backLabel: string;
  items: ToolItem[];
}

export interface ToolsContent {
  eyebrow: string;
  title: string;
  intro: string;
  cta: string;
  page: ToolsPage;
}

export interface ToolsSectionContent {
  tools: ToolsContent;
}

// ---- Services & Tools (two separate home-page sections) --------------------
// A distinct, home-page-only presentation layered on top of the real
// `services`/`tools` data — it doesn't replace `ServicesContent`/
// `ToolsContent` (the `/servicios` and `/tools` sub-pages still use those
// directly). Servicios and Tools are two consecutive home sections
// (`#services`, `#tools`); both read their copy from `servicesTools`.

/** One run of text in the services column's description — `strong: true`
 * segments render as `<strong>`, matching the semantic emphasis the copy
 * calls for, without embedding raw HTML in the content file. */
export interface ServicesToolsTextSegment {
  text: string;
  strong?: boolean;
}

/** One step of the "how I work" strip under the service cards. */
export interface ServicesProcessStep {
  title: string;
  text: string;
}

export interface ServicesProcess {
  title: string;
  steps: readonly ServicesProcessStep[];
}

export interface ServicesToolsServicesColumn {
  /** Accessible heading text; the visual title is `titleImage` when present. */
  title: string;
  titleImage?: TitleImage;
  description: readonly ServicesToolsTextSegment[];
  process: ServicesProcess;
  /** Closing link of the section (goes to the contact section). */
  ctaLabel: string;
}

/** Texts of the home tools catalog (filters, counter, "show all"). */
export interface ToolsCatalogCopy {
  /** First filter chip: the featured tools (the view the home catalog opens on). */
  filterFeatured: string;
  /** First filter chip of the `/tools/` page, which opens on every tool. */
  filterAll: string;
  /** Accessible name of the chip group. */
  categoriesLabel: string;
  /** "Show all (N)" button; `{n}` is replaced by the number of tools. */
  moreLabel: string;
  lessLabel: string;
  emptyLabel: string;
  /** [singular, plural] words of the counter line. */
  count: { tools: string[] };
}

export interface ServicesToolsToolsColumn {
  /** Accessible heading text; the visual title is `titleImage` when present. */
  title: string;
  titleImage?: TitleImage;
  description: string;
  catalog: ToolsCatalogCopy;
  /** Link of the home section to the page that lists every tool. */
  ctaLabel: string;
  /** Path of that page (language prefix included, like `ToolItem.href`). */
  href: string;
}

export interface ServicesToolsContent {
  services: ServicesToolsServicesColumn;
  tools: ServicesToolsToolsColumn;
}

export interface ServicesHomeSectionContent {
  servicesTools: Pick<ServicesToolsContent, "services">;
  services: { page: Pick<ServicesContent["page"], "articles"> };
}

export interface ToolsHomeSectionContent {
  servicesTools: Pick<ServicesToolsContent, "tools">;
  tools: { page: Pick<ToolsContent["page"], "items"> };
}

// ---- Contact --------------------------------------------------------------------
// `ContactSection` and `ContactForm` both receive the identical `t.contact`
// object.

export interface ContactLinks {
  email: string;
  /** Path of the CV (a PDF in `public/`), the text of the button in Contact,
   * and its accessible name. */
  cv: string;
  cvButton: string;
  cvAria: string;
  github: string;
  githubLabel: string;
  linktree: string;
  /** Visible label for the "Redes Sociales" / "Social Links" card — reuses
   * the existing Linktree URL (`linktree`), just no longer surfaces the
   * word "Linktree" itself. */
  linktreeLabel: string;
  linkedinLabel: string;
  /** Only used while `linkedin` has no URL: the card is then `aria-disabled`,
   * not a link, and shows this text as an accessible tooltip on hover/focus. */
  linkedinTooltip: string;
  /** LinkedIn profile URL. When present, both the sidebar and the Contact
   * section show a real link; remove it to turn both back into the disabled
   * card with its tooltip. */
  linkedin?: string;
}

export interface ContactFormFields {
  name: string;
  email: string;
  reason: string;
  reasonOptions: string[];
  message: string;
}

export interface ContactFormCopy {
  /** Line above the fields: says what "send" does (opens the mail app). */
  notice: string;
  submitIdle: string;
  submitLoading: string;
  /** Shown after the mail app has been asked to open. */
  submitSuccess: string;
  submitError: string;
  fields: ContactFormFields;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  titleImage?: TitleImage;
  /** Short line under the title. */
  text: string;
  /** Title and line of the "write to me directly" card. */
  directTitle: string;
  emailIntro: string;
  /** Label of the gold email button, and of the copy button before / after copying. */
  emailButton: string;
  copyLabel: string;
  copiedLabel: string;
  /** Label above the channel buttons. */
  channelsLabel: string;
  /** Title of the message form card. */
  formTitle: string;
  links: ContactLinks;
  form: ContactFormCopy;
}
export interface ContactSectionContent {
  contact: ContactContent;
}

// ---- Faq --------------------------------------------------------------------------

export interface FaqItem {
  q: string;
  a: string;
  /** Optional shortcut under the answer (an internal section or page). */
  link?: { label: string; href: string };
}

export interface FaqContent {
  eyebrow: string;
  title: string;
  titleImage?: TitleImage;
  /** Short line under the title. */
  lead: string;
  items: FaqItem[];
  /** The "your question is not here?" line and its link to Contact. */
  more: { text: string; linkLabel: string; href: string };
}

export interface FaqSectionContent {
  aim: Pick<AimContent, "title" | "launch">;
  faq: FaqContent;
  /** The last words of the page, under the questions. */
  closing: ClosingContent;
}

// ---- Video converter tool ---------------------------------------------------------
// Copy for the standalone `/tools/video-converter/` page and its React
// island (`src/components/VideoConverter/*`). Every user-facing string the
// tool needs lives here — same bilingual-content convention as the rest of
// this file — so the component itself never hardcodes text.

export interface VideoConverterDropzoneCopy {
  label: string;
  hint: string;
  button: string;
  dragActive: string;
  example: string;
  /** Line about Ctrl+V; only tools that accept a pasted image have it. */
  paste?: string;
  exampleError: string;
}

export interface VideoConverterFileInfoCopy {
  name: string;
  size: string;
  duration: string;
  format: string;
  unknownDuration: string;
}

export interface VideoConverterOutputCopy {
  label: string;
  mp3: string;
  mp4: string;
  bitrateLabel: string;
  bitrate128: string;
  bitrate192: string;
  bitrate256: string;
}

export interface VideoConverterActionsCopy {
  convert: string;
  cancel: string;
  download: string;
  reset: string;
}

export interface VideoConverterStatusCopy {
  loadingEngine: string;
  converting: string;
  done: string;
  cancelled: string;
}

export interface VideoConverterErrorsCopy {
  tooLarge: string;
  tooLong: string;
  unsupportedFormat: string;
  emptyFile: string;
  metadataUnreadable: string;
  engineLoadFailed: string;
  conversionFailed: string;
  noAudio: string;
  alreadyConverting: string;
}

/** Short, localized words used as a non-color state indicator next to
 * inline notices (see `.noticeMark` in `video-converter.module.css`) —
 * "No depender únicamente del color para comunicar estados". */
export interface VideoConverterLabelsCopy {
  error: string;
  warning: string;
}

export interface VideoConverterContent {
  seo: SeoContent;
  eyebrow: string;
  title: string;
  intro: string;
  /** Details listed under the description. */
  notes: string[];
  labels: VideoConverterLabelsCopy;
  dropzone: VideoConverterDropzoneCopy;
  fileInfo: VideoConverterFileInfoCopy;
  output: VideoConverterOutputCopy;
  actions: VideoConverterActionsCopy;
  status: VideoConverterStatusCopy;
  errors: VideoConverterErrorsCopy;
  memoryWarning: string;
}

/** `VideoConverterPageContent.astro`'s Props shape — mirrors the
 * `ToolsPageContent`/`ServicesPageContent` pattern of a narrow `Pick`-style
 * alias rather than the full `SiteContent`. */
export interface VideoConverterSectionContent {
  videoConverter: VideoConverterContent;
}

// ---- Background remover tool ------------------------------------------------------
// Copy for the `/tools/background-remover/` page and its React island
// (`src/components/BackgroundRemover/*`). Reuses the dropzone and notice-label
// shapes of the video converter.

export interface BackgroundRemoverContent {
  seo: SeoContent;
  eyebrow: string;
  title: string;
  intro: string;
  /** Details listed under the description. */
  notes: string[];
  labels: VideoConverterLabelsCopy;
  dropzone: VideoConverterDropzoneCopy;
  actions: { remove: string; download: string; reset: string };
  status: { loadingEngine: string; processing: string; done: string; nothingFound: string };
  preview: { original: string; result: string };
  errors: {
    tooLarge: string;
    unsupportedFormat: string;
    emptyFile: string;
    decodeFailed: string;
    engineLoadFailed: string;
    processingFailed: string;
    heic: string;
  };
  /** Word added to the downloaded file's name: "photo-<fileSuffix>.png". */
  fileSuffix: string;
  /** Model and library credits, shown under the tool. */
  credits: string;
}

export interface BackgroundRemoverSectionContent {
  backgroundRemover: BackgroundRemoverContent;
}

// ---- Closing ------------------------------------------------------------------------

export interface ClosingContent {
  text: string;
  signature: string;
  /** Accessible name of the round "back to top" button. */
  topLabel: string;
}

export interface ClosingStatementContent {
  closing: ClosingContent;
}

// ---- Root -------------------------------------------------------------------------
// The full shape of `content` in `src/content/site.js`. `t={t}` on every
// component in `src/pages/*.astro` passes this whole object, so `SiteContent`
// satisfies (structurally) every one of the narrower `*Content` aliases
// above — it's the ground truth the others are `Pick`-style views of.

/** Page shown for any URL that doesn't exist (`src/pages/404.astro`). */
export interface NotFoundContent {
  seo: { title: string; description: string };
  /** Small mono line above the number, e.g. "Error 404". */
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
}

export interface SiteContent {
  aim: AimContent;
  seo: SeoContent;
  nav: NavigationContent;
  hero: HeroContent;
  about: AboutContent;
  projects: ProjectsContent;
  services: ServicesContent;
  tools: ToolsContent;
  servicesTools: ServicesToolsContent;
  contact: ContactContent;
  faq: FaqContent;
  closing: ClosingContent;
  videoConverter: VideoConverterContent;
  notFound: NotFoundContent;
}

// ---- Locale root ------------------------------------------------------------
// `src/content/site.js` exports `content = { es: SiteContent, en: SiteContent }`
// — both locales share this exact shape, so every component-level `*Content`
// Props alias above stays valid for either one without change.
export interface LocalizedSiteContent {
  es: SiteContent;
  en: SiteContent;
}

export type Locale = keyof LocalizedSiteContent;
