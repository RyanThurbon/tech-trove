import { cn } from "@/lib/utils.ts";
import { PropsWithChildren } from "react";

interface SectionDescriptionProps extends PropsWithChildren {
  className?: string;
}

export function SectionDescription(props: SectionDescriptionProps) {
  return (
    <h2 className={cn("text-muted-foreground", props.className)}>
      {props.children}
    </h2>
  );
}
