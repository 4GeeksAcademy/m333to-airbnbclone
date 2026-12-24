import { HomePageContent } from "@/components/HomePageContent";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const Home = () => {
  return (
    <>
      <SiteHeader />
      <HomePageContent />
      <SiteFooter />
      <MobileBottomNav />
    </>
  );
};

export default Home;
