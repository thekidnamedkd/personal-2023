// This site's address and name: canonical URLs, the sitemap and share tags all read them.
// `pnpm deploy:test` sets SITE_URL so previews there fetch their own share image; `pnpm deploy` clears it.
export const SITE = process.env.SITE_URL ?? "https://kevin-davis.com";
export const NAME = "Kevin Davis";
export const TAGLINE = "fullstack dev with analogue interests.";
// Built from NAME and TAGLINE: search results, link previews, llms.txt and the JSON-LD show it.
export const DESCRIPTION = `${NAME}, ${TAGLINE}`;

/** Profiles elsewhere: the footer icons, llms.txt and the JSON-LD `sameAs` all read this. */
export const PROFILES = [
  { label: "GitHub", href: "https://github.com/thekidnamedkd" },
  { label: "Twitter", href: "https://twitter.com/thekidnamedkd" },
  { label: "Spotify", href: "https://open.spotify.com/user/kidnamedkd" },
  { label: "Are.na", href: "https://www.are.na/kevin-davis" },
] as const;
