import { useEffect } from "react";
import { Outlet, Route, Routes, useLocation } from "react-router-dom";
import AitheronSite from "./App.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import CaseStudiesPage from "./pages/CaseStudiesPage.jsx";
import CaseStudyPage from "./pages/CaseStudyPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import { I18nProvider } from "./i18n/I18nProvider.jsx";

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

function LocaleShell({ lang }) {
  return (
    <I18nProvider lang={lang}>
      <Outlet />
    </I18nProvider>
  );
}

function localizedRoutes() {
  return [
    <Route key="home" index element={<AitheronSite />} />,
    <Route key="service" path="services/:slug" element={<ServicePage />} />,
    <Route key="studies" path="case-studies" element={<CaseStudiesPage />} />,
    <Route key="study" path="case-studies/:slug" element={<CaseStudyPage />} />,
    <Route key="miss" path="*" element={<NotFound />} />,
  ];
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/el" element={<LocaleShell lang="el" />}>
          {localizedRoutes()}
        </Route>
        <Route path="/" element={<LocaleShell lang="en" />}>
          {localizedRoutes()}
        </Route>
      </Routes>
    </>
  );
}
