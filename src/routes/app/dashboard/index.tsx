
import { createFileRoute } from "@tanstack/react-router";
import { useLayoutEffect } from "react";
// import { useAuthGuard } from "@/hooks/useAuthGuard";
import { About } from "./-components/about";
import Header from "./-components/header";
import HeroSection from "./-components/hero-section";
import Learn from "./-components/learn";
import Plan from "./-components/plan";
import Referral from "./-components/referral";
import EarnReward from "./-components/reward";
import StartSaving from "./-components/saving";
import SavingsSteps from "./-components/how-use-it";

// import BottomNav from "@/components/bottom-nav";

export const Route = createFileRoute("/app/dashboard/")({
  component: Home,
});

function Home() {
  // const canRender = useAuthGuard();
  useLayoutEffect(() => {
    document.title = "Dashboard | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);
  // if (!canRender) return null;
  return (
    <div className="max-w-7xl m-auto pb-20">
      <Header />
      <div className="max-w-6xl m-auto w-full lg:grid lg:grid-cols-12">
        <div className="lg:col-span-12">
          <HeroSection />
        </div>

        <div className="lg:col-span-6">
          <EarnReward />
        </div>

        <div className="lg:col-span-6 ">
          <Learn />
        </div>

        <div className="lg:col-span-12">
          <Plan />
        </div>

        <div className="lg:col-span-12 px-4 py-2 md:py-4">
          {/* Changed md:grid-cols-2 to lg:grid-cols-2 */}
          {/* Container ensures both columns have the same height */}
          <div className="grid grid-cols-1 xl:grid-cols-2 md:gap-6 items-start">
            {/* Wrap your components in a div that takes full height */}
            <div className="flex flex-col h-full">
              <Referral />
            </div>

            <div className="flex flex-col h-full">
              <StartSaving />
            </div>
          </div>
        </div>

        <div className="col-span-12">
          <SavingsSteps />
        </div>

      </div>
      <div className="lg:col-span-12">
        <About />
      </div>
      {/* <AutoInvestCard /> */}
      {/* <BottomNav /> */}
    </div>
  );
}

export default Home;
