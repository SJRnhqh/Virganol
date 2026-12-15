// apps/ui/src/components/workbench/stage/DevelopingView.tsx
import { props } from "@stylexjs/stylex";

import { developingViewStyles } from "@/styles";
import { DevelopingViewIcon } from "@/icons";

/** Developing view of the workbench.
 *
 * 工作台的开发中视图。
 */
export const DevelopingView = () => {
  return (
    <div {...props(developingViewStyles.root)}>
      <DevelopingViewIcon />

      <p {...props(developingViewStyles.tagline)}>
        "Refining Nectar into specialized Mead...
        <br />
        the brewing takes time."
      </p>
    </div>
  );
};
