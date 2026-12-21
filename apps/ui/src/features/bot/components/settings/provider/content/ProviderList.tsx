// apps/ui/src/features/bot/components/settings/provider/content/ProviderList.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";

import { PROVIDER_IDS } from "@/features/bot/constants";
import { providerListStyles } from "@/features/bot/styles";
import { ProviderItem } from "./cards";

/** Provider list.
 *
 * 供应商列表。
 */
export const ProviderList = (): JSX.Element => {
  const { item, lastItem } = providerListStyles;

  return ( // TBD
    <>
      {PROVIDER_IDS.map((providerId, index) => (
        <div key={providerId} {...props(item, index === PROVIDER_IDS.length - 1 && lastItem)}>
          <ProviderItem id={providerId} />
        </div>
      ))}
    </>
  );
};
