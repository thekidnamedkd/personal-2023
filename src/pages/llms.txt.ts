import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

import { DESCRIPTION, NAME, PROFILES, SITE } from "../site";

const section = async (name: "work" | "snapshot") => {
  const groups = await getCollection(name);
  return groups
    .toSorted((a, b) => a.data.order - b.data.order)
    .flatMap(({ data }) => [
      `### ${data.title}`,
      "",
      ...data.entries.map((e) => {
        const notes = [e.description, e.tools && `built with ${e.tools}`]
          .filter(Boolean)
          .join("; ");
        return `- [${e.title}](${e.href})${notes ? `: ${notes}` : ""}`;
      }),
      "",
    ]);
};

// The same content as the pages, as Markdown for agents. The email address stays out on purpose.
export const GET: APIRoute = async () => {
  const body = [
    `# ${NAME}`,
    "",
    `> ${DESCRIPTION}`,
    "",
    `## Work (${SITE}/)`,
    "",
    ...(await section("work")),
    `## Snapshot (${SITE}/snapshot/)`,
    "",
    ...(await section("snapshot")),
    "## Elsewhere",
    "",
    ...PROFILES.map((p) => `- ${p.label}: ${p.href}`),
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
