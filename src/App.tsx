import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import PackageDetail from "./pages/PackageDetail";
import About from "./pages/About";
import CategoryDetail from "./pages/CategoryDetail";
import SearchResults from "./pages/SearchResults.tsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinasi" element={<Destinations />} />
            <Route path="/destinasi/:slug" element={<PackageDetail />} />
            <Route path="/kategori/:categoryId" element={<CategoryDetail />} />
            <Route path="/cari" element={<SearchResults />} />
            <Route path="/tentang" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
