import { Route, Routes } from "react-router-dom";
import AitheronSite from "./App.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AitheronSite />} />
      <Route path="/services/:slug" element={<ServicePage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
