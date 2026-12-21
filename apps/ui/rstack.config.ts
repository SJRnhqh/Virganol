// apps/ui/rstack.config.ts
import { define } from "rstack";

define.fmt({
  semi: true,
  ignorePatterns: ["**/*", "!**/", "!src/features/bot/view/**"],
});
