// apps/ui/rslint.config.ts
import simpleImportSort from "eslint-plugin-simple-import-sort";
import stylex from "@stylexjs/eslint-plugin";
import { defineConfig, globalIgnores, js, ts, type ESLintPlugin } from "@rslint/core";

/** Index barrel syntax rules.
 *
 * 入口文件语法规则。
 */
const sharedSyntax = [
  {
    message: "Remove empty statements; keep imports in one sortable block.",
    selector: "EmptyStatement",
  },
  {
    message: "Use static imports only; dynamic import() is not allowed.",
    selector: "ImportExpression",
  },
  {
    message: "Write re-exports without attributes.",
    selector:
      "ExportNamedDeclaration[source][attributes.length>0], ExportAllDeclaration[attributes.length>0]",
  },
];

/** Rslint lint config.
 *
 * Rslint 检查配置。
 */
export default defineConfig([
  globalIgnores(["dist", "src/features/shared/generated/**"]),
  js.configs.recommended,
  ts.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { parserOptions: { project: "./tsconfig.app.json" } },
    plugins: ["@typescript-eslint", "import", "react-hooks"],
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { fixStyle: "inline-type-imports", prefer: "type-imports" },
      ],
      "@typescript-eslint/explicit-module-boundary-types": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-import-type-side-effects": "error",
      "@typescript-eslint/no-meaningless-void-operator": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "import/first": "error",
      "import/newline-after-import": [
        "error",
        { considerComments: true, count: 1, exactCount: true },
      ],
      "import/no-duplicates": ["error", { "prefer-inline": true }],
      "import/no-empty-named-blocks": "error",
      "import/no-named-default": "error",
      "import/no-namespace": "error",
      "import/no-self-import": "error",
      "import/no-useless-path-segments": "error",
      "import/no-webpack-loader-syntax": "error",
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
      "react-hooks/rules-of-hooks": "error",
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { stylex },
    rules: {
      "stylex/no-conflicting-props": "error",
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
    files: ["**/index.ts"],
    plugins: { simpleImportSort: simpleImportSort as ESLintPlugin },
    rules: {
      "no-restricted-syntax": [
        "error",
        ...sharedSyntax,
        {
          message: "Keep index.ts barrels pure; write re-exports only.",
          selector: "ImportDeclaration",
        },
      ],
      "simpleImportSort/exports": "error",
    },
  },
  {
    files: ["src/styles/**/*.ts", "src/features/**/styles/**/*.ts"],
    plugins: { stylex },
    rules: {
      "stylex/enforce-extension": "error",
      "stylex/no-legacy-contextual-styles": "error",
      "stylex/no-nonstandard-styles": "error",
      "stylex/no-unused": "error",
      "stylex/sort-keys": "error",
      "stylex/valid-shorthands": "error",
      "stylex/valid-styles": "error",
    },
  },
  {
    files: ["rsbuild.config.ts", "rslint.config.ts"],
    rules: {
      "sort-keys": "error",
    },
  },
]);
