import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import ArticlePost from "./pages/ArticlePost";
import Projects from "./pages/Projects";
import Governance from "./pages/Governance";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

// The routes on their own, so the build-time prerender (src/entry-server.tsx)
// can render them with a static router instead of the browser one.
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/governance" element={<Governance />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:slug" element={<ArticlePost />} />

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
