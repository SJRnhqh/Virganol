// apps/ui/src/features/bot/components/settings/provider/content/ProviderTitle.tsx
import { props } from "@stylexjs/stylex";
import type { JSX } from "react";
import { RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import {
  phaseIconVariants,
  pulseIconVariants,
  refreshButtonVariants,
} from "@/features/shared/lib";
import { PROVIDER_CHECK_PHASES } from "@/features/bot/constants";
import { PHASE_CLOUD_ICONS } from "@/features/bot/icons";
import { useProviderCheckStore } from "@/features/bot/store";
import { triggerProviderManualRefresh } from "@/features/bot/services";
import { providerTitleStyles } from "@/features/bot/styles";

/** Provider title.
 *
 * 供应商标题。
 */
export const ProviderTitle = (): JSX.Element => { // TBD: features
  const phase = useProviderCheckStore((s) => s.phase);
  const isChecking = phase === PROVIDER_CHECK_PHASES.CHECKING;
  const PhaseIcon = PHASE_CLOUD_ICONS[phase];
  const { root, title, controls, phaseIcon, refreshButton, refreshIcon } = providerTitleStyles;

  return (
    <div {...props(root)}>
      <h2 {...props(title)}>LLM Providers</h2>

      <div {...props(controls)}>
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            variants={phaseIconVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {isChecking ? (
              <motion.div variants={pulseIconVariants} animate="pulsing">
                <PhaseIcon {...props(phaseIcon)} />
              </motion.div>
            ) : (
              <PhaseIcon {...props(phaseIcon)} />
            )}
          </motion.div>
        </AnimatePresence>
        <motion.button
          type="button"
          variants={refreshButtonVariants}
          initial="idle"
          whileTap={isChecking ? undefined : "tap"}
          disabled={isChecking}
          onClick={handleRefresh}
          {...props(refreshButton)}
        >
          <RefreshCw {...props(refreshIcon)} />
        </motion.button>
      </div>
    </div>
  );
};

/** Triggers Provider checks manually.
 *
 * 手动触发供应商检查。
 */
function handleRefresh(): void {
  const reportFailure = (error: unknown) =>
    console.error("[React] triggerProviderManualRefresh failed:", error);

  void triggerProviderManualRefresh()
    .then((result) => {
      if (result.status === "error") reportFailure(result.error);
    })
    .catch(reportFailure);
}
