import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: ["terrazzo.config.ts"],
  // Imported from src/styles.css, which knip does not follow.
  ignoreDependencies: ["tailwindcss"],
};

export default config;
