import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { tourPackages } from "@/src/data/packages";
import TourCard from "@/src/components/Tour";
import { ArrowLeft, Compass, Globe } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const categoryMeta = {
  alam: {
    title: "Petualangan Alam",
    description: "Jelajahi keindahan alam liar, dari gunung hingga danau.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200",
  },
  budaya: {
    title: "Budaya & Sejarah",
    description: "Temukan kekayaan warisan budaya dan sejarah yang mendalam.",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200",
  },
  kuliner: {
    title: "Kuliner Lokal",
    description:
      "Nikmati petualangan rasa dengan hidangan khas yang menggugah selera.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200",
  },
  relaksasi: {
    title: "Relaksasi & Spa",
    description:
      "Manjakan diri Anda dengan ketenangan dan perawatan tradisional yang menenangkan.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200",
  },
};

export default function CategoryDetail() {
  const { categoryId } = useParams();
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

  const meta = categoryMeta[categoryId as keyof typeof categoryMeta];
  const filteredTours = tourPackages.filter((t) => t.category === categoryId);

  if (!meta) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Kategori tidak ditemukan</h1>
        <Link to="/" className="text-blue-600 font-bold">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="bg-slate-50 min-h-screen pb-20 md:pb-32 overflow-hidden"
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-blue-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Hero */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 0.5], [0, 100]) }}
          className="absolute inset-0"
        >
          <img
            src={meta.image}
            alt={meta.title}
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              x: mousePos.x * 2,
              y: mousePos.y * 2 + Math.sin(Date.now() / 1000) * 10,
              rotate: mousePos.x * 0.5,
            }}
            className="absolute top-1/4 left-10 md:left-20 text-white/10"
          >
            <Compass className="w-32 h-32 md:w-48 md:h-48" />
          </motion.div>
          <motion.div
            animate={{
              x: -mousePos.x * 3,
              y: -mousePos.y * 3 + Math.cos(Date.now() / 1000) * 15,
              rotate: -mousePos.x * 0.3,
            }}
            className="absolute bottom-1/4 right-10 md:right-20 text-white/10"
          >
            <Globe className="w-40 h-40 md:w-64 md:h-64" />
          </motion.div>

          <motion.div
            style={{ x: useTransform(scrollYProgress, [0, 0.5], [0, -200]) }}
            className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-black text-white/5 whitespace-nowrap pointer-events-none select-none"
          >
            {meta.title.toUpperCase()}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 z-20">
          <div className="max-w-7xl mx-auto">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors font-black text-xs md:text-sm uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Kembali
            </Link>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 tracking-tight leading-tight"
            >
              {meta.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/80 text-sm md:text-xl max-w-2xl leading-relaxed"
            >
              {meta.description}
            </motion.p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 relative z-10">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xl md:text-3xl font-black text-slate-900 tracking-tight">
            Paket Tersedia
          </h2>
          <span className="text-slate-400 font-bold text-sm md:text-base">
            <span className="text-blue-600">{filteredTours.length}</span> Paket
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredTours.map((tour, i) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
            >
              <TourCard tour={tour} />
            </motion.div>
          ))}
        </div>

        {filteredTours.length === 0 && (
          <div className="text-center py-20 md:py-32 bg-white rounded-[2.5rem] md:rounded-[3rem] border border-dashed border-slate-200 shadow-sm">
            <p className="text-slate-400 text-base md:text-lg font-bold">
              Belum ada paket wisata untuk kategori ini.
            </p>
            <Link
              to="/destinasi"
              className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-2xl font-black mt-8 hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-600/20"
            >
              Lihat Semua Paket
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
