import { CatalogPageContent } from "@/components/CatalogPageContent";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const CatalogPage = () => (
  <>
    <SiteHeader />
    <CatalogPageContent />
    <SiteFooter />
    <MobileBottomNav />
  </>
);

export default CatalogPage;
