/** @type { import('@storybook/react-vite').StorybookConfig } */

import path from "path";
import { fileURLToPath } from "node:url";

const dirname =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

const config = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  framework: "@storybook/react-vite",
  viteFinal: (config) => {
    if (!config.resolve) config.resolve = {};
    if (!config.resolve.alias) config.resolve.alias = {};

    config.resolve.alias["@"] = path.resolve(dirname, "../src");
    config.resolve.alias["@app"] = path.resolve(dirname, "../src/blocks/app");
    config.resolve.alias["@widgets"] = path.resolve(
      dirname,
      "../src/blocks/widgets",
    );
    config.resolve.alias["@shared"] = path.resolve(
      dirname,
      "../src/blocks/shared",
    );

    return config;
  },
};
export default config;
