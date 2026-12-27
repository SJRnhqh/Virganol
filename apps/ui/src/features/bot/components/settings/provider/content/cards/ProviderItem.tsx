// apps/ui/src/features/bot/components/settings/provider/content/cards/ProviderItem.tsx
import type { JSX } from "react";

import type { ProviderId } from "@/features/shared";
import { useProvider } from "@/features/bot/hooks";
import { ProviderCard } from "./ProviderCard";

/** Provider item.
 *
 * 供应商项。
 */
export const ProviderItem = ({ id }: { id: ProviderId }): JSX.Element => { // TBD: features
  const providerCard = useProvider(id);

  return <ProviderCard {...providerCard} />;
};
