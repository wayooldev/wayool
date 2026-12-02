import { Route, Routes } from "react-router-dom";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScrollToHash } from "@/components/ScrollToHash";
import { SiteLayout } from "@/layouts/SiteLayout";
import { organizationJsonLd, webSiteJsonLd } from "@/lib/seo/json-ld";
import BlogPage from "@/pages/BlogPage";
import CareersPage from "@/pages/CareersPage";
import HomePage from "@/pages/HomePage";
import CookiesPage from "@/pages/legal/CookiesPage";
import PrivacyPage from "@/pages/legal/PrivacyPage";
import TermsPage from "@/pages/legal/TermsPage";
import LiveCountdownFortnitePrivacyPage from "@/pages/legal/privacy/LiveCountdownFortnitePrivacyPage";
import LuzParroquialPrivacyPage from "@/pages/legal/privacy/LuzParroquialPrivacyPage";
import OfflinePage from "@/pages/OfflinePage";
import FaqPage from "@/pages/support/FaqPage";
import HelpPage from "@/pages/support/HelpPage";

export default function App() {
  return (
    <>
      <ScrollToHash />
      <JsonLd data={[organizationJsonLd(), webSiteJsonLd()]} />
      <Routes>
        <Route path="/~offline" element={<OfflinePage />} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/support/faq" element={<FaqPage />} />
          <Route path="/support/help" element={<HelpPage />} />
          <Route path="/legal/privacy" element={<PrivacyPage />} />
          <Route
            path="/legal/privacy/luz-parroquial"
            element={<LuzParroquialPrivacyPage />}
          />
          <Route
            path="/legal/privacy/live-countdown-fortnite"
            element={<LiveCountdownFortnitePrivacyPage />}
          />
          <Route path="/legal/terms" element={<TermsPage />} />
          <Route path="/legal/cookies" element={<CookiesPage />} />
        </Route>
      </Routes>
    </>
  );
}
