// apps/ui/src/components/settings/panels/GeneralPanel.tsx
import { Rocket, Settings2 } from "lucide-react";

export const GeneralPanel = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full animate-in fade-in zoom-in duration-500">
      <div className="relative mb-6">
        <Settings2 className="text-primary/60" size={48} />
        <Rocket
          className="absolute -top-2 -right-2 text-rose-400 animate-bounce"
          size={24}
        />
      </div>

      <h2 className="text-xl font-medium text-primary/60 tracking-tight">
        General Settings
      </h2>

      <p className="mt-2 text-sm text-primary/30 font-light italic">
        "Refining Nectar into specialized Mead... the brewing takes time."
      </p>
    </div>
  );
};
