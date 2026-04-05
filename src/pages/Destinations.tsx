import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { tourPackages } from "@/src/data/packages";
import TourCard from "@/src/components/Tour";
import { Compass, Globe } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function Destinations() {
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

  return (
    <div
      ref={containerRef}
      className="bg-slate-50 min-h-screen overflow-hidden"
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-blue-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      <div className="pt-32 md:pt-48 pb-20 md:pb-32 px-6 relative">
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
            EXPLORE DESTINATIONS
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                Pilih <span className="text-blue-600">Petualangan</span> Anda
              </h1>
              <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
                Dari puncak gunung hingga kedalaman danau, temukan paket wisata
                yang paling sesuai dengan jiwa petualang Anda.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {tourPackages.map((tour, i) => (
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

          {tourPackages.length === 0 && (
            <div className="text-center py-20 md:py-32 bg-white rounded-[3rem] border border-dashed border-slate-200">
              <p className="text-slate-400 text-lg font-bold">
                Belum ada paket wisata yang tersedia saat ini.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
