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
    plugins: ["@typescript-eslint", "import", "react-hooks"],
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { "fixStyle": "inline-type-imports", "prefer": "type-imports" }
      ],
      "@typescript-eslint/no-import-type-side-effects": "error",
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
      "no-debugger": "error",
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              importNames: ["default"],
              message: "Import named members from react.",
              name: "react",
            },
          ],
          patterns: [
            {
              message: "Omit trailing slashes in import sources.",
              regex: "/$",
            },
            {
              message: "Node.js built-in modules are not allowed in UI source.",
              regex: "^node:",
            },
          ],
        },
      ],
      "no-useless-catch": "error",
      "no-useless-rename": "error",
      "no-var": "error",
      "prefer-const": [
        "error",
        { "destructuring": "any", "ignoreReadBeforeAssign": false }
      ],
      "prefer-rest-params": "error",
      "prefer-spread": "error",
      "react-hooks/rules-of-hooks": "error",
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    ignores: ["rsbuild.config.ts", "rslint.config.ts", "src/App.tsx"],
    rules: {
      "no-restricted-exports": [
        "error",
        {
          restrictDefaultExports: {
            defaultFrom: true,
            direct: true,
            named: true,
            namedFrom: true,
            namespaceFrom: true,
          },
        },
      ],
    },
  },
  {
    files: ["rsbuild.config.ts", "rslint.config.ts"],
    rules: {
      "sort-keys": "error",
    },
  },
]);
