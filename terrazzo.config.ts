import { defineConfig } from "@terrazzo/cli";
import css from "@terrazzo/plugin-css";

export default defineConfig({
  tokens: ["./tokens/kd.tokens.json"],
  outDir: "./src/",
  plugins: [
    css({
      filename: "tokens.css",
      legacyHex: true,
      // Prefixed so src/styles.css can map them into Tailwind's theme without name clashes.
      variableName: (token) => `--kd-${token.id.replaceAll(".", "-")}`,
    }),
  ],
});
