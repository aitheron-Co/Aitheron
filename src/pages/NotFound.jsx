import { Link } from "react-router-dom";
import { notFoundMeta } from "../seo.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function NotFound() {
  usePageMeta(notFoundMeta);

  return (
    <div className="min-h-screen bg-black text-white grid place-items-center p-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-yellow-400">Page not found</h1>
        <p className="mt-3 text-white/80">The page you requested does not exist.</p>
        <Link to="/" className="mt-6 inline-block text-yellow-400 underline">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
