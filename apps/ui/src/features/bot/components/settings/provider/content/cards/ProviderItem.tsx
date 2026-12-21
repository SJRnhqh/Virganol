// apps/ui/src/features/bot/components/settings/provider/content/cards/ProviderItem.tsx
import type { JSX } from "react";

import type { WithProviderId } from "@/features/bot/types";
import { useProvider } from "@/features/bot/hooks";
import { ProviderCard } from "./ProviderCard";

/** Provider item.
 *
 * 供应商项。
 */
export const ProviderItem = ({ id }: WithProviderId): JSX.Element => { // TBD
  const providerCard = useProvider(id);

  return <ProviderCard {...providerCard} />;
};
