import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Calendar, 
  ChevronDown, 
  MessageCircle, 
  ArrowLeft,
  Clock,
  Tag,
  Compass,
  Globe
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { tourPackages } from '@/src/data/packages';
import { cn } from '@/src/lib/utils';

export default function PackageDetail() {
  const { slug } = useParams();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const tour = tourPackages.find(p => p.slug === slug);
  const [activeDay, setActiveDay] = useState<number | null>(1);

  if (!tour) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Paket tidak ditemukan</h1>
        <Link to="/destinasi" className="text-blue-600 font-bold">Kembali ke Destinasi</Link>
      </div>
    );
  }

  const waLink = `https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20${encodeURIComponent(tour.title)},%20apakah%20ada%20jadwal%20kosong%20untuk%20bulan%20depan?`;

  return (
    <div ref={containerRef} className="bg-white min-h-screen pb-20 md:pb-32 overflow-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-blue-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Hero */}
      <section className="relative h-[50vh] md:h-[70vh] overflow-hidden">
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 0.5], [0, 150]) }}
          className="absolute inset-0"
        >
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        
        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ 
              x: mousePos.x * 2,
              y: mousePos.y * 2 + Math.sin(Date.now() / 1000) * 10,
              rotate: mousePos.x * 0.5
            }}
            className="absolute top-1/4 left-10 md:left-20 text-white/10"
          >
            <Compass className="w-32 h-32 md:w-48 md:h-48" />
          </motion.div>
          <motion.div
            animate={{ 
              x: -mousePos.x * 3,
              y: -mousePos.y * 3 + Math.cos(Date.now() / 1000) * 15,
              rotate: -mousePos.x * 0.3
            }}
            className="absolute bottom-1/4 right-10 md:right-20 text-white/10"
          >
            <Globe className="w-40 h-40 md:w-64 md:h-64" />
          </motion.div>
          
          <motion.div
            style={{ x: useTransform(scrollYProgress, [0, 0.5], [0, -200]) }}
            className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-black text-white/5 whitespace-nowrap pointer-events-none select-none"
          >
            {tour.title.toUpperCase()}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 z-20">
          <div className="max-w-7xl mx-auto">
            <Link to="/destinasi" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors font-black text-xs md:text-sm uppercase tracking-widest">
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Kembali ke Katalog
            </Link>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-tight"
            >
              {tour.title}
            </motion.h1>
            <div className="flex flex-wrap items-center gap-4 md:gap-8 text-white/90">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                <Clock className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
                <span className="font-bold text-xs md:text-base">{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-2xl shadow-xl shadow-blue-600/20">
                <Tag className="w-4 h-4 md:w-5 md:h-5 text-blue-200" />
                <span className="font-black text-sm md:text-xl tracking-tight">Rp {tour.price.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-20 relative z-20">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-6 tracking-tight">Deskripsi Paket</h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-10">
              {tour.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tour.highlights.map((h, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-5 bg-slate-50 rounded-3xl border border-slate-100 group hover:bg-blue-50 hover:border-blue-100 transition-all"
                >
                  <div className="bg-blue-100 p-1.5 rounded-full shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm md:text-base font-bold text-slate-700 leading-tight">{h}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-10 flex items-center gap-4 tracking-tight">
              <Calendar className="w-7 h-7 md:w-8 md:h-8 text-blue-600" /> Itinerary Perjalanan
            </h2>
            <div className="space-y-6">
              {tour.itinerary.map((item, i) => (
                <motion.div 
                  key={item.day} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "border rounded-[2rem] transition-all duration-500 overflow-hidden",
                    activeDay === item.day ? "border-blue-200 bg-blue-50/30 shadow-xl shadow-blue-600/5" : "border-slate-100 bg-white"
                  )}
                >
                  <button
                    onClick={() => setActiveDay(activeDay === item.day ? null : item.day)}
                    className="w-full flex items-center justify-between p-6 md:p-8 text-left"
                  >
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className={cn(
                        "w-10 h-10 md:w-14 md:h-14 rounded-2xl flex items-center justify-center font-black text-base md:text-xl transition-all duration-500",
                        activeDay === item.day ? "bg-blue-600 text-white scale-110 shadow-lg shadow-blue-600/20" : "bg-slate-100 text-slate-400"
                      )}>
                        {item.day}
                      </div>
                      <h3 className="font-black text-slate-900 text-base md:text-xl tracking-tight">{item.title}</h3>
                    </div>
                    <ChevronDown className={cn("w-6 h-6 text-slate-400 transition-all duration-500", activeDay === item.day && "rotate-180 text-blue-600")} />
                  </button>
                  {activeDay === item.day && (
                    <div className="px-6 md:px-8 pb-8 pt-0 ml-14 md:ml-20">
                      <p className="text-slate-600 leading-relaxed whitespace-pre-wrap text-sm md:text-base">{item.description}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16"
          >
            <div>
              <h3 className="text-lg md:text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 tracking-tight">
                <CheckCircle2 className="w-6 h-6 text-blue-600" /> Termasuk (Include)
              </h3>
              <ul className="space-y-5">
                {tour.includes.map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-4 text-slate-600 text-sm md:text-base"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />
                    <span className="font-bold">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg md:text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 tracking-tight">
                <XCircle className="w-6 h-6 text-rose-500" /> Tidak Termasuk (Exclude)
              </h3>
              <ul className="space-y-5">
                {tour.excludes.map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-4 text-slate-600 text-sm md:text-base"
                  >
                    <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 shrink-0" />
                    <span className="font-bold">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.section>
        </div>

        {/* Sidebar / CTA */}
        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="sticky top-32 bg-slate-900 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-10 text-white shadow-2xl shadow-slate-900/40"
          >
            <h3 className="text-2xl md:text-3xl font-black mb-6 tracking-tight">Siap Berangkat?</h3>
            <p className="text-slate-400 mb-8 leading-relaxed text-sm md:text-base">
              Hubungi kami sekarang untuk menanyakan ketersediaan jadwal atau konsultasi kustomisasi paket.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center justify-between py-4 border-b border-white/10">
                <span className="text-slate-400 font-bold text-sm">Durasi</span>
                <span className="font-black text-lg">{tour.duration}</span>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-white/10">
                <span className="text-slate-400 font-bold text-sm">Harga Dasar</span>
                <span className="font-black text-2xl text-blue-400 tracking-tight">Rp {tour.price.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-blue-600/20"
            >
              <MessageCircle className="w-6 h-6" /> Pesan via WhatsApp
            </a>
            
            <p className="text-center text-[10px] text-white/40 mt-8 uppercase tracking-[0.2em] font-black">
              Respon cepat dalam 30 menit
            </p>
          </motion.div>
        </div>
      </div>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-6 right-6 z-40 lg:hidden">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-2xl shadow-blue-600/40 active:scale-95 border border-white/10 backdrop-blur-md"
        >
          <MessageCircle className="w-6 h-6" /> Pesan Sekarang
        </a>
      </div>
    </div>
  );
}
