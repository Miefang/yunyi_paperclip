import { AnimatePresence, motion } from "motion/react";

import { cn } from "../../lib/utils";
import type { CredentialMode } from "./ModelSourceTiles";
import { LINK_LABEL_FADE_IN, LINK_LABEL_FADE_OUT } from "./onboarding-motion";
import { useTranslation } from "@/i18n";

const NATIVE_MODES: CredentialMode[] = ["subscription", "api"];

const OTHER_MODE: Record<CredentialMode, CredentialMode> = {
  subscription: "api",
  api: "subscription",
};

export function CredentialModeLink({
  mode,
  onChange,
}: {
  mode: CredentialMode;
  onChange: (next: CredentialMode) => void;
}) {
  return <ModeLink destination={OTHER_MODE[mode]} onClick={() => onChange(OTHER_MODE[mode])} modes={NATIVE_MODES} />;
}

function ModeLink({ destination, onClick, modes }: {
  destination: CredentialMode;
  onClick: () => void;
  modes: CredentialMode[];
}) {
  const { t } = useTranslation();
  const labelFor = (m: CredentialMode) =>
    m === "subscription" ? t("onboarding.useSubscriptionInstead") : t("onboarding.useApiKeyInstead");
  return (
    <button
      type="button"
      aria-label={labelFor(destination)}
      onClick={onClick}
      className={cn(
        "group grid cursor-pointer px-3 py-2 text-left text-sm font-medium",
        "rounded-md outline-none focus-visible:ring-ring/50 focus-visible:ring-(length:--rad-3)",
      )}
    >
      {modes.map((sizerMode) => (
        <span
          key={sizerMode}
          aria-hidden
          className="invisible col-start-1 row-start-1 whitespace-nowrap"
        >
          {labelFor(sizerMode)}
        </span>
      ))}

      <AnimatePresence initial={false} mode="sync">
        <motion.span
          key={destination}
          className={cn(
            "col-start-1 row-start-1 justify-self-start whitespace-nowrap",
            "underline decoration-muted-foreground/40 underline-offset-4",
            "text-muted-foreground transition-colors",
            "group-hover:text-foreground group-hover:decoration-foreground/40",
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: LINK_LABEL_FADE_IN }}
          exit={{ opacity: 0, transition: LINK_LABEL_FADE_OUT }}
        >
          {labelFor(destination)}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
