// apps/ui/src/components/workbench/stage/DevelopingView.tsx
import { props } from "@stylexjs/stylex";

import { developingViewStyles } from "@/styles";
import { ModuleBrewingCaskIcon } from "@/icons";

/** Developing view of the workbench.
 *
 * 工作台的开发中视图。
 */
export const DevelopingView = () => {
  return ( // TBD
    <div {...props(developingViewStyles.root)}>
      <ModuleBrewingCaskIcon />

      <p {...props(developingViewStyles.tagline)}>
        "Refining Nectar into specialized Mead...
        <br />
        the brewing takes time."
      </p>
    </div>
  );
};
