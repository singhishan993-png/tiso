import { createFileRoute, Outlet } from "@tanstack/react-router";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import { EnquiryProvider } from "@/components/site/EnquiryContext";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <EnquiryProvider>
      <div className="min-h-screen bg-background">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </EnquiryProvider>
  );
}