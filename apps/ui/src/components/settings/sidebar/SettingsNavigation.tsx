// apps/ui/src/components/settings/sidebar/SettingsNavigation.tsx
import { motion } from "framer-motion";
import { Settings2 } from "lucide-react";

import { SETTINGS_TABS } from "@/constants";
import { useSettingsStore } from "@/store";
import { MODULE_ICONS } from "@/icons";
import { SettingsNavItem } from "./SettingsNavItem";

export const SettingsNavigation = () => {
  const { activeTab, setTab } = useSettingsStore();

  return (
    <motion.nav className="flex-1 px-3 space-y-1.5">
      {SETTINGS_TABS.map((tab) => (
        <SettingsNavItem
          icon={tab.id === "general" ? Settings2 : MODULE_ICONS[tab.id]}
          isActive={activeTab === tab.id}
          key={tab.id}
          label={tab.label}
          onClick={() => setTab(tab.id)}
        />
      ))}
    </motion.nav>
  );
};
