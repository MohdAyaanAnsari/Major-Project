import BottomNav from "@/components/bottom-nav";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { Outlet, createFileRoute, useRouterState } from "@tanstack/react-router";
import { useLayoutEffect, useRef } from "react";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  const canRender = useAuthGuard();
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const { location } = useRouterState();
  
  useLayoutEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);
  
  if (!canRender) return null;
  return (
    <div className="flex bg-[#120325] h-screen w-screen overflow-hidden">
      <div className="flex flex-col flex-1 min-w-0">

        {/* THIS is the real scroll container */}
        <main ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className=" mx-auto w-full">
            <Outlet />
          </div>
      
      <div className="sticky bottom-0 z-50">
        <BottomNav />
      </div>
        </main>

      </div>
    </div>
  );
}
