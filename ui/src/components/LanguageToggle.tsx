import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { setAppLocale, useAppLocale, useTranslation } from "../i18n";

type LanguageToggleVariant = "icon" | "menu-action" | "compact-menu-action";

interface LanguageToggleProps {
  className?: string;
  variant?: LanguageToggleVariant;
  onAfterToggle?: () => void;
}

export function LanguageToggle({
  className,
  variant = "icon",
  onAfterToggle,
}: LanguageToggleProps) {
  const { t } = useTranslation();
  const locale = useAppLocale();
  const isZh = locale === "zh-CN";
  const nextLocale = isZh ? "en" : "zh-CN";
  const label = isZh ? t("common.switchToEnglish") : t("common.switchToChinese");
  const shortBadge = isZh ? "中文" : "EN";

  function handleClick() {
    setAppLocale(nextLocale);
    onAfterToggle?.();
  }

  if (variant === "compact-menu-action") {
    return (
      <button
        type="button"
        className={cn(
          "flex h-(--profile-popover-row-height) w-full items-center gap-(--profile-popover-row-gap) rounded-lg px-2.5 text-left text-(length:--text-compact) font-medium leading-(--profile-popover-label-line-height) text-foreground transition-colors hover:bg-accent",
          className,
        )}
        onClick={handleClick}
        aria-label={label}
      >
        <span className="flex size-5 shrink-0 items-center justify-center text-muted-foreground">
          <Languages className="size-4" />
        </span>
        <span className="min-w-0 flex-1 truncate">{label}</span>
        <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
          {shortBadge}
        </span>
      </button>
    );
  }

  if (variant === "menu-action") {
    return (
      <button
        type="button"
        className={cn(
          "flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-accent/60",
          className,
        )}
        onClick={handleClick}
        aria-label={label}
      >
        <span className="mt-0.5 rounded-lg border border-border bg-background/70 p-2 text-muted-foreground">
          <Languages className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-foreground">{label}</span>
          <span className="block text-xs text-muted-foreground">
            {t("common.languageToggleDescription")}
          </span>
        </span>
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={cn("h-8 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground", className)}
    >
      <Languages className="size-3.5" />
      <span>{shortBadge}</span>
    </Button>
  );
}
