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
    plugins: ["import", "react-hooks"],
    rules: {
      "import/first": "error",
      "import/newline-after-import": [
        "error",
        { "considerComments": true, "count": 1, "exactCount": true }
      ],
      "import/no-useless-path-segments": "error",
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
