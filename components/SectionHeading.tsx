import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  center?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  children,
  center = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-9 max-w-[720px] md:mb-12",
        center && "mx-auto text-center",
        className,
      )}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children ? <p className="text-body">{children}</p> : null}
    </div>
  );
}
