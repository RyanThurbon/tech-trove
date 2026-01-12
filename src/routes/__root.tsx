import { PageLayout } from "@/components/layouts/page-layout";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/shared/hero";
import { Navbar } from "@/components/shared/navbar";
import type { QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import z from "zod";
import appCss from "../styles.css?url";

interface AppContext {
  queryClient: QueryClient;
}

const rootSearchParamSchema = z
  .object({
    page: z.number().min(1).optional(),
    perPage: z.number().min(1).optional(),
  })
  .optional();

export const Route = createRootRouteWithContext<AppContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "TechTrove",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap",
      },
      { rel: "dns-prefetch", href: "https://hacker-news.firebaseio.com" },
    ],
  }),
  validateSearch: (params) => {
    const parsed = rootSearchParamSchema.safeParse(params);

    if (!parsed.success) {
      return { page: 1, perPage: 3 };
    }

    return parsed.data;
  },
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <PageLayout>
          <Navbar />
          <div className="flex flex-col gap-y-10 flex-1 mt-16">
            <Hero />
            {children}
          </div>
          <Footer />
        </PageLayout>
        <Scripts />
      </body>
    </html>
  );
}
