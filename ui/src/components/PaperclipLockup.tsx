import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PaperclipLockupProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  decorative?: boolean;
  title?: string;
}

/**
 * Full yunyi_paperclip brand lockup: Yunyi logo mark + "yunyi_paperclip" wordmark.
 */
export function PaperclipLockup({
  decorative = false,
  title = "yunyi_paperclip",
  className,
  ...rest
}: PaperclipLockupProps) {
  return (
    <span
      {...rest}
      className={cn("inline-flex items-center gap-2 font-semibold tracking-tight text-foreground", className)}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
    >
      <img
        src="/yunyi-logo.png"
        alt=""
        className="h-full max-h-7 w-auto shrink-0 rounded-md object-contain"
        aria-hidden="true"
      />
      <span className="leading-none">yunyi_paperclip</span>
    </span>
  );
}

/** The Yunyi brand mark alone. */
export function PaperclipMark({
  decorative = false,
  title = "yunyi_paperclip",
  className,
  ...rest
}: PaperclipLockupProps) {
  return (
    <span
      {...rest}
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
    >
      <img
        src="/yunyi-logo.png"
        alt={decorative ? "" : title}
        className="size-full rounded-md object-contain"
      />
    </span>
  );
}
