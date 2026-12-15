// apps/ui/rslint.config.ts
import { defineConfig, globalIgnores } from "@rslint/core";

/** Rslint lint config.
 *
 * Rslint 检查配置。
 */
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { parserOptions: { project: "./tsconfig.app.json" } },
    plugins: ["import", "react-hooks"],
    rules: {
      "import/first": "error",
      "import/newline-after-import": [
        "error",
        { "considerComments": true, "count": 1, "exactCount": true }
      ],
      "import/no-duplicates": ["error", { "prefer-inline": true }],
      "import/no-empty-named-blocks": "error",
      "import/no-named-default": "error",
      "import/no-namespace": "error",
      "import/no-self-import": "error",
      "import/no-useless-path-segments": "error",
      "import/no-webpack-loader-syntax": "error",
      "no-useless-rename": "error",
      "react-hooks/rules-of-hooks": "error",
    },
  },
  {
    files: ["rsbuild.config.ts", "rslint.config.ts"],
    rules: {
      "sort-keys": "error",
    },
  },
]);
