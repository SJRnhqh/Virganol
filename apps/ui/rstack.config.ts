// apps/ui/rstack.config.ts
import { define } from "rstack";

define.fmt({
  semi: true,
  singleQuote: false,
  tabWidth: 2,
  arrowParens: "always",
  trailingComma: "es5",
  printWidth: 100,
  sortPackageJson: false,
  ignorePatterns: [
    "**/*",
    "!**/",
    "!rsbuild.config.ts",
    "!rslint.config.ts",
    "!rstack.config.ts",
    "!src/main.tsx",
    "!src/App.tsx",
    "!src/layouts/**",
    "!src/components/**",
    "!src/features/bot/services/api/**",
    "!src/features/bot/view/**",
    "!src/icons/**",
    "!src/hooks/**",
    "!src/store/**",
    "!src/lib/**",
    "!src/constants/**",
    "!src/types/**",
  ],
});
