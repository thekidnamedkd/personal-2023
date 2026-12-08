import { readFile } from "node:fs/promises";

import { Resvg } from "@resvg/resvg-js";
import type { APIRoute } from "astro";
import satori from "satori";

import tokens from "../../tokens/kd.tokens.json" with { type: "json" };
import { NAME, SITE, TAGLINE } from "../site";

const C = Object.fromEntries(
  Object.entries(tokens.color)
    .filter(([key]) => !key.startsWith("$"))
    .map(([key, t]) => [key, (t as { $value: { hex: string } }).$value.hex])
);

const div = (style: Record<string, unknown>, children?: unknown) => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});

// The share card: the site's window on its desk, drawn at build time. Satori cannot read woff2, so W95FA's .otf sets all of it.
export const GET: APIRoute = async () => {
  const [font, logo] = await Promise.all([
    readFile("public/fonts/w95fa.otf"),
    readFile("public/assets/kd_logo.png"),
  ]);
  const svg = await satori(
    div(
      {
        width: 1200,
        height: 630,
        padding: 56,
        boxSizing: "border-box",
        background: C.page,
        fontFamily: "W95FA",
        color: C.ink,
      },
      [
        div(
          {
            flex: 1,
            boxSizing: "border-box",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 48,
            background: C.window,
            border: `4px solid ${C.ink}`,
            boxShadow: "12px 12px 0 rgba(0,0,0,0.12)",
          },
          [
            div({ alignItems: "center", gap: 48 }, [
              {
                type: "img",
                props: {
                  src: `data:image/png;base64,${logo.toString("base64")}`,
                  width: 260,
                  height: 260,
                },
              },
              div({ flexDirection: "column", gap: 12 }, [
                div({ fontSize: 96, lineHeight: 1 }, NAME),
                div({ borderBottom: `3px solid ${C.ink}`, width: "100%" }),
                div({ fontSize: 44 }, TAGLINE),
              ]),
            ]),
            div(
              { justifyContent: "flex-end", fontSize: 32 },
              new URL(SITE).host
            ),
          ]
        ),
      ]
    ) as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "W95FA", data: font, weight: 400 }],
    }
  );
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), {
    headers: { "Content-Type": "image/png" },
  });
};
