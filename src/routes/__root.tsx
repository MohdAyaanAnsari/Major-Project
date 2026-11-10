import { HeadContent, Scripts, createRootRoute, useRouterState } from "@tanstack/react-router";
import { useLayoutEffect } from "react";
import appCss from "../styles.css?url";
import { Spinner } from "@/components/ui/spinner";
import { Sidebar } from "@/store/store";
import NotFound from "./NotFound";



function ScrollToTopOnRouteChange() {
  const { location } = useRouterState();
  useLayoutEffect(() => {
    document.title = "TooBux | Save Right, Shine Bright"
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, [location.pathname]);
  return null;
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TanStack Start Starter" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),

  shellComponent: RootDocument,
  
  // Use the imported component here
  notFoundComponent: () => <NotFound />,

  pendingComponent: () => (
    <div className="flex min-h-[50vh] justify-center items-center">
      <Spinner className="size-32 text-[#A855F7]" />
    </div>
  ),
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, setSidebarOpen } = Sidebar();

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-[#120325] text-white">
        {sidebarOpen && (
          <div
            className="hidden md:block fixed inset-0 bg-black/50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <main>{children}</main>
        <ScrollToTopOnRouteChange />
        <Scripts />
      </body>
    </html>
  );
}