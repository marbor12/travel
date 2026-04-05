import { useSearchParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { tourPackages } from "@/src/data/packages";
import TourCard from "@/src/components/Tour";
import {
  ArrowLeft,
  Search as SearchIcon,
  MapPin,
  Calendar,
  Users,
  Compass,
  Globe,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const location = searchParams.get("location") || "";
  const date = searchParams.get("date") || "";
  const guests = searchParams.get("guests") || "";

  const filteredTours = tourPackages.filter((tour) => {
    const matchesLocation =
      tour.location.toLowerCase().includes(location.toLowerCase()) ||
      tour.title.toLowerCase().includes(location.toLowerCase());
    // Simplified date and guest logic for demo
    return matchesLocation;
  });

  return (
    <div
      ref={containerRef}
      className="bg-slate-50 min-h-screen pb-16 md:pb-24 overflow-hidden"
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-blue-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      <div className="pt-32 md:pt-48 px-6 relative">
        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              x: mousePos.x * 2,
              y: mousePos.y * 2 + Math.sin(Date.now() / 1000) * 10,
              rotate: mousePos.x * 0.5,
            }}
            className="absolute top-1/4 left-10 md:left-20 text-blue-600/5"
          >
            <Compass className="w-32 h-32 md:w-48 md:h-48" />
          </motion.div>
          <motion.div
            animate={{
              x: -mousePos.x * 3,
              y: -mousePos.y * 3 + Math.cos(Date.now() / 1000) * 15,
              rotate: -mousePos.x * 0.3,
            }}
            className="absolute bottom-1/4 right-10 md:right-20 text-blue-600/5"
          >
            <Globe className="w-40 h-40 md:w-64 md:h-64" />
          </motion.div>

          <motion.div
            style={{ x: useTransform(scrollYProgress, [0, 0.5], [0, -200]) }}
            className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-black text-slate-900/[0.02] whitespace-nowrap pointer-events-none select-none"
          >
            SEARCH RESULTS
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-10 md:mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6 transition-colors font-black text-sm uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Kembali
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                  Hasil <span className="text-blue-600">Pencarian</span>
                </h1>
                <div className="flex flex-wrap gap-2 md:gap-4">
                  {location && (
                    <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-2xl text-xs md:text-sm font-black uppercase tracking-wider">
                      <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4" />{" "}
                      {location}
                    </div>
                  )}
                  {date && (
                    <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-2xl text-xs md:text-sm font-black uppercase tracking-wider">
                      <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" /> {date}
                    </div>
                  )}
                  {guests && (
                    <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-2xl text-xs md:text-sm font-black uppercase tracking-wider">
                      <Users className="w-3.5 h-3.5 md:w-4 md:h-4" /> {guests}{" "}
                      Tamu
                    </div>
                  )}
                </div>
              </motion.div>
              <p className="text-slate-400 font-bold text-sm md:text-base">
                Ditemukan{" "}
                <span className="text-blue-600">{filteredTours.length}</span>{" "}
                paket wisata
              </p>
            </div>
          </div>

          {filteredTours.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredTours.map((tour, i) => (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                >
                  <TourCard tour={tour} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 md:py-32 bg-white rounded-[2.5rem] md:rounded-[3rem] border border-dashed border-slate-200 shadow-sm"
            >
              <div className="bg-slate-50 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <SearchIcon className="w-6 h-6 md:w-8 md:h-8 text-slate-300" />
              </div>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-2 tracking-tight">
                Tidak Ada Hasil
              </h2>
              <p className="text-slate-500 mb-8 text-sm md:text-base px-6">
                Maaf, kami tidak menemukan paket yang sesuai dengan kriteria
                Anda.
              </p>
              <Link
                to="/destinasi"
                className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-600/20"
              >
                Lihat Semua Paket
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
