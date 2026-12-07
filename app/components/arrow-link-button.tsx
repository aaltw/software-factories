import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "~/components/ui/button";

export const ARROW_NUDGE_CLASSES =
  "ml-2 size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1";

type ArrowLinkButtonProps = {
  to: string;
  children: ReactNode;
} & Pick<ComponentProps<typeof Button>, "size" | "variant">;

export function ArrowLinkButton({
  to,
  children,
  size,
  variant,
}: ArrowLinkButtonProps) {
  return (
    <Button asChild size={size} variant={variant}>
      <Link to={to} className="group">
        {children}
        <ArrowRight className={ARROW_NUDGE_CLASSES} aria-hidden="true" />
      </Link>
    </Button>
  );
}
