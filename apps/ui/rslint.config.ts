// apps/ui/rslint.config.ts
import simpleImportSort from "eslint-plugin-simple-import-sort";
import stylex from "@stylexjs/eslint-plugin";
import { defineConfig, globalIgnores, type ESLintPlugin } from "@rslint/core";

/** Rslint lint config.
 *
 * Rslint 检查配置。
 */
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { stylex },
    rules: {
      "stylex/no-conflicting-props": "error",
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { parserOptions: { project: "./tsconfig.app.json" } },
    plugins: ["@typescript-eslint", "import", "react-hooks"],
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { "fixStyle": "inline-type-imports", "prefer": "type-imports" }
      ],
      "@typescript-eslint/explicit-module-boundary-types": "error",
      "@typescript-eslint/no-array-constructor": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-import-type-side-effects": "error",
      "@typescript-eslint/no-meaningless-void-operator": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "for-direction": "error",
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
      "no-async-promise-executor": "error",
      "no-case-declarations": "error",
      "no-compare-neg-zero": "error",
      "no-cond-assign": "error",
      "no-constant-binary-expression": "error",
      "no-constant-condition": "error",
      "no-control-regex": "error",
      "no-debugger": "error",
      "no-delete-var": "error",
      "no-dupe-else-if": "error",
      "no-duplicate-case": "error",
      "no-empty": "error",
      "no-empty-character-class": "error",
      "no-empty-pattern": "error",
      "no-empty-static-block": "error",
      "no-ex-assign": "error",
      "no-extra-boolean-cast": "error",
      "no-fallthrough": "error",
      "no-global-assign": "error",
      "no-irregular-whitespace": "error",
      "no-loss-of-precision": "error",
      "no-misleading-character-class": "error",
      "no-nonoctal-decimal-escape": "error",
      "no-octal": "error",
      "no-prototype-builtins": "error",
      "no-regex-spaces": "error",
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
      "no-self-assign": "error",
      "no-shadow-restricted-names": "error",
      "no-sparse-arrays": "error",
      "no-unassigned-vars": "error",
      "no-unexpected-multiline": "error",
      "no-unsafe-finally": "error",
      "no-unsafe-optional-chaining": "error",
      "no-unused-labels": "error",
      "no-unused-private-class-members": "error",
      "no-useless-assignment": "error",
      "no-useless-backreference": "error",
      "no-useless-catch": "error",
      "no-useless-escape": "error",
      "no-useless-rename": "error",
      "no-var": "error",
      "prefer-const": [
        "error",
        { "destructuring": "any", "ignoreReadBeforeAssign": false }
      ],
      "prefer-rest-params": "error",
      "prefer-spread": "error",
      "preserve-caught-error": "error",
      "react-hooks/rules-of-hooks": "error",
      "require-yield": "error",
      "use-isnan": "error",
      "valid-typeof": "error",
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
