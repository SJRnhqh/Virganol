// apps/ui/rsbuild.config.ts
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginTailwindcss } from "@rsbuild/plugin-tailwindcss";
import stylex from "@stylexjs/unplugin";

/**
 * Rsbuild build config.
 *
 * Rsbuild 构建配置。
 */
export default defineConfig(({ env }) => ({
  html: { template: "./index.html" },
  plugins: [pluginReact(), pluginTailwindcss()],
  server: { strictPort: true },
  source: {
    entry: { index: "./src/main.tsx" },
    tsconfigPath: "./tsconfig.app.json",
  },
  tools: {
    rspack: {
      plugins: [
        stylex.rspack({
          aliases: { "@/*": [`${import.meta.dirname}/src/*`] },
          runtimeInjection: env === "development",
          sxPropName: false,
          useCSSLayers: true,
        }),
      ],
    },
    swc: { jsc: { transform: { verbatimModuleSyntax: true } } },
  },
}));
