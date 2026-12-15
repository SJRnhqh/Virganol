// apps/ui/src/icons/HollowBrewingCask.ts
import { createLucideIcon } from "lucide-react";

/** Hollow brewing cask icon.
 *
 * 镂空酿酒桶图标。
 */
export const HollowBrewingCask = createLucideIcon("brewing-cask-hollow", [
  [
    "path",
    {
      d: `M4.8 2.4 Q12 0.6 19.2 2.4 Q22.8 12 19.2 21.6 Q12 23.4 4.8 21.6 Q1.2 12 4.8 2.4 Z
          M12 7.2 A4.8 4.8 0 1 0 12 16.8 A4.8 4.8 0 1 0 12 7.2 Z`,
      fill: "currentColor",
      fillOpacity: 0.14,
      fillRule: "evenodd",
      strokeWidth: 0.6,
      key: "body",
    },
  ],
  [
    "path",
    {
      d: `M7.2 1.95 6.6 4.35 M10.2 1.65 9.9 4.2 M13.8 1.65 14.1 4.2 M16.8 1.95 17.4 4.35
          M6.3 6.3 Q5.1 12 6.3 17.7 M17.7 6.3 Q18.9 12 17.7 17.7
          M6.6 19.65 7.2 22.05 M9.9 19.8 10.2 22.35 M14.1 19.8 13.8 22.35 M17.4 19.65 16.8 22.05`,
      strokeWidth: 0.42,
      key: "staves",
    },
  ],
  [
    "path",
    {
      d: `M4.05 4.8 Q12 3.3 19.95 4.8 L20.475 6.6 Q12 5.1 3.525 6.6 Z
          M3.525 17.4 Q12 18.9 20.475 17.4 L19.95 19.2 Q12 20.7 4.05 19.2 Z`,
      fill: "currentColor",
      fillOpacity: 0.2,
      strokeWidth: 0.525,
      key: "hoops",
    },
  ],
  [
    "path",
    {
      d: "M5.7 5.4h.03M18.3 5.4h.03M5.7 18.6h.03M18.3 18.6h.03",
      strokeWidth: 0.6,
      key: "rivets",
    },
  ],
]);
