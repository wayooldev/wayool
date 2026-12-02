import { Outlet } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export function SiteLayout() {
  return (
    <>
      <Navbar />
      <main id="main-content" aria-label="Main content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
