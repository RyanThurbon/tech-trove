import { cn } from "@/lib/utils.ts";
import { PropsWithChildren } from "react";

interface PageLayoutProps extends PropsWithChildren {
  className?: string;
}

export function PageLayout(props: PageLayoutProps) {
  return (
    <div
      className={cn(
        "container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
        props.className,
      )}
    >
      <main className="flex flex-col min-h-screen">{props.children}</main>
    </div>
  );
}
