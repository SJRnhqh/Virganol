// apps/ui/src/components/workbench/stage/DevelopingView.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { developingViewStyles } from "@/styles";
import { ModuleBrewingCaskIcon } from "@/icons";

/** Developing view of the workbench.
 *
 * 工作台的开发中视图。
 */
export const DevelopingView = (): JSX.Element => {
  const { root, tagline } = developingViewStyles;

  return (
    <div {...props(root)}>
      <ModuleBrewingCaskIcon />

      <p {...props(tagline)}>
        "Refining Nectar into specialized Mead...
        <br />
        the brewing takes time."
      </p>
    </div>
  );
};
