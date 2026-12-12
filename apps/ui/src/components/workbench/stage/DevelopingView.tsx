// apps/ui/src/components/workbench/stage/DevelopingView.tsx
import { props } from "@stylexjs/stylex";
import { Rocket } from "lucide-react";
import { createElement } from "react";

import type { DevelopingViewProps } from "@/types";
import { developingViewStyles } from "@/styles";
import { MODULE_ICONS } from "@/icons";

/** Developing view of the workbench.
 *
 * 工作台的开发中视图。
 */
export const DevelopingView = ({ moduleId }: DevelopingViewProps) => {
  return ( // TBD: JSX
    <div {...props(developingViewStyles.root)}>
      <div {...props(developingViewStyles.illustration)}>
        {createElement(MODULE_ICONS[moduleId], {
          ...props(developingViewStyles.icon),
          strokeWidth: 1,
        })}
        <Rocket {...props(developingViewStyles.rocket)} />
      </div>

      <h2 {...props(developingViewStyles.title)}>{moduleId}</h2>

      <p {...props(developingViewStyles.description)}>
        "Refining Nectar into specialized Mead... the brewing takes time."
      </p>
    </div>
  );
};
