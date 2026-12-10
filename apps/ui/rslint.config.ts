// apps/ui/rslint.config.ts
import { defineConfig, globalIgnores } from "@rslint/core";

/** Rslint lint config.
 *
 * Rslint 检查配置。
 */
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["src/**/*.{ts,tsx,css}"],
    plugins: ["import"],
    rules: {
      "no-useless-rename": "error",
      "import/first": "error",
      "import/newline-after-import": [
        "error",
        { "count": 1, "exactCount": true, "considerComments": true }
      ],
      "import/no-useless-path-segments": "error",
    },
  },
]);
