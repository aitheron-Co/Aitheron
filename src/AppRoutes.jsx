import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import AitheronSite from "./App.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import CaseStudiesPage from "./pages/CaseStudiesPage.jsx";
import CaseStudyPage from "./pages/CaseStudyPage.jsx";
import NotFound from "./pages/NotFound.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<AitheronSite />} />
        {/* Slugs include oracle-dba, sql-server-dba, db2-dba, database-health-check, azure, aws, and confluent. */}
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
