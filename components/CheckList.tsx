import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/services";
import { cn } from "@/lib/cn";

type CheckListProps = {
  items: ReactNode[];
  icon?: IconName;
  className?: string;
};

export function CheckList({
  items,
  icon = "check",
  className,
}: CheckListProps) {
  return (
    <ul className={cn("check-list", className)}>
      {items.map((item, index) => (
        <li key={index}>
          <Icon name={icon} />
          {item}
        </li>
      ))}
    </ul>
  );
}
