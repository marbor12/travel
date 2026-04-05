import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  Map,
  CalendarCheck,
  Star,
  Search,
  MapPin,
  Calendar,
  Users,
  X,
  Compass,
  Globe,
  Palmtree,
  Mountain,
  Waves,
  Camera,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { tourPackages } from "@/src/data/packages";
import TourCard from "@/src/components/Tour";
import { cn } from "@/src/lib/utils";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence } from "motion/react";

export default function Home() {
  const bestSellers = tourPackages.filter((p) => p.isBestSeller);
  const navigate = useNavigate();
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

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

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

  const [searchData, setSearchData] = useState({
    location: "Danau Toba",
    date: "",
    guests: "2",
  });

  const [selectedImage, setSelectedImage] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchData.location) params.append("location", searchData.location);
    if (searchData.date) params.append("date", searchData.date);
    if (searchData.guests) params.append("guests", searchData.guests);
    navigate(`/cari?${params.toString()}`);
  };

  return (
    <div ref={containerRef} className="overflow-hidden bg-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-blue-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1571738342116-6862b3636c60?q=80&w=2000&auto=format&fit=crop"
            alt="Lake Toba"
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-white" />
        </motion.div>

        {/* Floating Decorative Elements with Mouse Parallax */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              x: mousePos.x * 2,
              y: mousePos.y * 2 + Math.sin(Date.now() / 1000) * 10,
              rotate: mousePos.x * 0.5,
            }}
            className="absolute top-1/4 left-10 md:left-20 text-blue-400/10"
          >
            <Compass className="w-32 h-32 md:w-48 md:h-48" />
          </motion.div>
          <motion.div
            animate={{
              x: -mousePos.x * 3,
              y: -mousePos.y * 3 + Math.cos(Date.now() / 1000) * 15,
              rotate: -mousePos.x * 0.3,
            }}
            className="absolute bottom-1/4 right-10 md:right-20 text-blue-400/10"
          >
            <Globe className="w-40 h-40 md:w-64 md:h-64" />
          </motion.div>

          {/* Animated Background Text */}
          <motion.div
            style={{ x: useTransform(scrollYProgress, [0, 0.5], [0, -200]) }}
            className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-black text-white/5 whitespace-nowrap pointer-events-none select-none"
          >
            WISETRAVEL
          </motion.div>
        </div>

        <div className="relative z-20 w-full max-w-5xl mx-auto">
          <motion.div
            style={{ opacity: heroOpacity }}
            className="flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="inline-block bg-blue-600 text-white text-[10px] md:text-xs font-black uppercase tracking-[0.5em] px-6 py-2.5 rounded-full mb-8 shadow-2xl shadow-blue-600/40"
            >
              The Ultimate Journey
            </motion.div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[0.9] tracking-tighter px-4 text-center">
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="block"
              >
                UNLEASH THE
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-blue-500"
              >
                WILD SIDE
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed px-6 text-center font-medium"
            >
              Beyond the ordinary. Experience the world through the eyes of
              those who call it home.
            </motion.p>

            {/* Search Bar - Fixed Visibility & Scale */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, type: "spring" }}
              className="w-full max-w-4xl px-4"
            >
              <div className="bg-white p-2 md:p-3 rounded-2xl md:rounded-full border border-slate-200 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.2)]">
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-1">
                  {/* Location */}
                  <div className="flex-1 flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-xl md:rounded-full transition-colors group">
                    <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-blue-100 transition-colors shrink-0">
                      <MapPin className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 text-left">
                      <label className="block text-[8px] uppercase font-black text-slate-400 tracking-widest mb-0.5">
                        Lokasi
                      </label>
                      <input
                        type="text"
                        value={searchData.location}
                        onChange={(e) =>
                          setSearchData({
                            ...searchData,
                            location: e.target.value,
                          })
                        }
                        className="bg-transparent border-none text-sm font-bold text-slate-900 focus:ring-0 p-0 w-full placeholder:text-slate-300"
                        placeholder="Cari lokasi..."
                      />
                    </div>
                  </div>

                  <div className="hidden md:block w-px h-8 bg-slate-100" />

                  {/* Date */}
                  <div className="flex-1 flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-xl md:rounded-full transition-colors group">
                    <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-blue-100 transition-colors shrink-0">
                      <Calendar className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 text-left">
                      <label className="block text-[8px] uppercase font-black text-slate-400 tracking-widest mb-0.5">
                        Tanggal
                      </label>
                      <input
                        type="date"
                        value={searchData.date}
                        onChange={(e) =>
                          setSearchData({ ...searchData, date: e.target.value })
                        }
                        className="bg-transparent border-none text-sm font-bold text-slate-900 focus:ring-0 p-0 w-full [color-scheme:light]"
                      />
                    </div>
                  </div>

                  <div className="hidden md:block w-px h-8 bg-slate-100" />

                  {/* Guests */}
                  <div className="flex-1 flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-xl md:rounded-full transition-colors group">
                    <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-blue-100 transition-colors shrink-0">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 text-left">
                      <label className="block text-[8px] uppercase font-black text-slate-400 tracking-widest mb-0.5">
                        Tamu
                      </label>
                      <input
                        type="number"
                        value={searchData.guests}
                        onChange={(e) =>
                          setSearchData({
                            ...searchData,
                            guests: e.target.value,
                          })
                        }
                        className="bg-transparent border-none text-sm font-bold text-slate-900 focus:ring-0 p-0 w-full"
                        min="1"
                      />
                    </div>
                  </div>

                  {/* Search Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSearch}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl md:rounded-full flex items-center justify-center gap-2 font-black transition-all shadow-lg shadow-blue-600/20 group"
                  >
                    <Search className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                    <span className="text-sm">Cari</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-16 flex flex-col items-center gap-2 opacity-40"
            >
              <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">
                Scroll
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Keunggulan Section - Bento Grid Layout */}
      <section className="py-32 md:py-48 px-6 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs md:text-sm font-black text-blue-600 uppercase tracking-[0.5em] mb-6"
            >
              The Explorer Standard
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9]"
            >
              Why We Are <br /> <span className="text-blue-600">Different</span>
            </motion.h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Bento Item 1 - Large */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-8 p-10 md:p-16 rounded-[3.5rem] bg-slate-900 text-white relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -mr-32 -mt-32 group-hover:bg-blue-600/30 transition-all duration-700" />
              <div className="relative z-10">
                <div className="mb-12 bg-blue-600 w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-600/40">
                  <ShieldCheck className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-3xl md:text-5xl font-black mb-8 tracking-tight">
                  Dipandu Ahli Lokal Berlisensi
                </h4>
                <p className="text-white/60 leading-relaxed text-lg md:text-xl max-w-2xl">
                  Pemandu kami bukan sekadar penunjuk jalan. Mereka adalah
                  pencerita, penjaga alam, dan sahabat yang akan membawa Anda
                  menyelami jiwa setiap destinasi yang sesungguhnya.
                </p>
              </div>
              <div className="absolute bottom-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                <Mountain className="w-40 h-40" />
              </div>
            </motion.div>

            {/* Bento Item 2 - Small Vertical */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-4 p-10 md:p-12 rounded-[3.5rem] bg-blue-600 text-white flex flex-col justify-between group"
            >
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-xl mb-12">
                <Map className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-black mb-6 tracking-tight">
                  Rute Eksklusif
                </h4>
                <p className="text-white/80 leading-relaxed text-base md:text-lg">
                  Kami memiliki akses ke lokasi-lokasi yang tidak akan Anda
                  temukan di peta turis biasa.
                </p>
              </div>
            </motion.div>

            {/* Bento Item 3 - Small Horizontal */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-4 p-10 md:p-12 rounded-[3.5rem] bg-slate-100 text-slate-900 group"
            >
              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-12 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                <CalendarCheck className="w-8 h-8" />
              </div>
              <h4 className="text-2xl md:text-3xl font-black mb-6 tracking-tight">
                Fleksibilitas Total
              </h4>
              <p className="text-slate-500 leading-relaxed text-base md:text-lg">
                Atur jadwal sesuai keinginan Anda. Kami yang menyesuaikan dengan
                Anda, bukan sebaliknya.
              </p>
            </motion.div>

            {/* Bento Item 4 - Medium */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-8 p-10 md:p-16 rounded-[3.5rem] bg-blue-50 border border-blue-100 text-slate-900 relative overflow-hidden group"
            >
              <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                <div className="md:w-1/2">
                  <div className="mb-10 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm">
                    <Camera className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">
                    Dokumentasi Profesional
                  </h4>
                  <p className="text-slate-500 leading-relaxed text-lg">
                    Setiap paket sudah termasuk layanan dokumentasi foto dan
                    video untuk memastikan momen Anda abadi dengan kualitas
                    terbaik.
                  </p>
                </div>
                <div className="md:w-1/2 grid grid-cols-2 gap-4">
                  <div className="aspect-square bg-blue-200 rounded-3xl overflow-hidden rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <img
                      src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=400"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square bg-blue-300 rounded-3xl overflow-hidden -rotate-6 group-hover:rotate-0 transition-transform duration-500 mt-8">
                    <img
                      src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=400"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-blue-600/5 pointer-events-none">
                MEMORIES
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visi & Komitmen Section */}
      <section className="py-20 md:py-32 px-6 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 md:gap-20">
          <div className="lg:w-1/2 relative w-full">
            <div className="relative z-10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=1000&auto=format&fit=crop"
                alt="Our Commitment"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 bg-blue-600 text-white p-6 md:p-10 rounded-3xl shadow-2xl z-20">
              <div className="text-3xl md:text-5xl font-black mb-1">20+</div>
              <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-80">
                Tahun Pengalaman
              </div>
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-50 -z-10" />
          </div>

          <div className="lg:w-1/2 text-center lg:text-left mt-10 lg:mt-0">
            <h2 className="text-xs md:text-sm font-black text-blue-600 uppercase tracking-[0.4em] mb-4">
              Visi & Komitmen Kami
            </h2>
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-8 leading-tight tracking-tight">
              Dedikasi untuk <br className="hidden md:block" /> Pariwisata
              Berkelanjutan
            </h3>
            <p className="text-base md:text-lg text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
              "Dunia bukan hanya tentang tempat, tapi tentang cerita dan
              orang-orangnya. Kami telah menghabiskan dua dekade menjelajahi
              alam liar, mendaki gunung, dan bercengkerama dengan masyarakat
              lokal untuk memastikan setiap tamu kami mendapatkan pengalaman
              yang paling jujur."
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-12 justify-center lg:justify-start">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="text-slate-400 font-bold text-sm">
                Dipercaya oleh ribuan wisatawan
              </span>
            </div>
            <Link
              to="/tentang"
              className="inline-flex items-center gap-3 text-blue-600 font-black text-lg hover:gap-5 transition-all group"
            >
              Baca Cerita Kami{" "}
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tour Categories - Redesigned for better visual appeal */}
      <section className="py-20 md:py-32 px-6 bg-slate-900 relative overflow-hidden">
        {/* Decorative background elements */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -mr-72 -mt-72"
        />
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-blue-900/30 rounded-full blur-[150px] -ml-72 -mb-72"
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
            <div className="max-w-2xl">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-block text-blue-400 font-black uppercase tracking-[0.6em] text-[10px] md:text-xs mb-6"
              >
                Choose Your Vibe
              </motion.span>
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-7xl font-black text-white leading-[0.85] tracking-tighter"
              >
                CRAFT YOUR <br />{" "}
                <span className="text-blue-500">ADVENTURE</span>
              </motion.h3>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="md:max-w-xs"
            >
              <p className="text-white/40 leading-relaxed text-base md:text-lg mb-6">
                From high-altitude treks to deep cultural immersions. We don't
                just travel, we explore.
              </p>
              <div className="flex gap-3">
                <div className="w-12 h-1 bg-blue-600 rounded-full" />
                <div className="w-4 h-1 bg-white/10 rounded-full" />
                <div className="w-4 h-1 bg-white/10 rounded-full" />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                id: "alam",
                name: "Nature",
                image:
                  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800",
                icon: <Mountain className="w-6 h-6" />,
                count: 12,
                color: "from-blue-600/80",
              },
              {
                id: "budaya",
                name: "Culture",
                image:
                  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800",
                icon: <Globe className="w-6 h-6" />,
                count: 8,
                color: "from-amber-600/80",
              },
              {
                id: "kuliner",
                name: "Foodie",
                image:
                  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800",
                icon: <Users className="w-6 h-6" />,
                count: 15,
                color: "from-rose-600/80",
              },
              {
                id: "relaksasi",
                name: "Relax",
                image:
                  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800",
                icon: <Waves className="w-6 h-6" />,
                count: 5,
                color: "from-teal-600/80",
              },
            ].map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
              >
                <Link
                  to={`/kategori/${cat.id}`}
                  className="group relative h-[400px] md:h-[550px] rounded-[3rem] overflow-hidden cursor-pointer block"
                >
                  {/* Background Image */}
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />

                  {/* Overlays */}
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-t via-slate-900/20 to-transparent opacity-60 transition-opacity duration-700",
                      cat.color,
                    )}
                  />
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors duration-700" />

                  {/* Content */}
                  <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 bg-white/10 backdrop-blur-2xl rounded-2xl flex items-center justify-center text-white border border-white/20 group-hover:bg-white group-hover:text-slate-900 transition-all duration-500">
                        {cat.icon}
                      </div>
                      <span className="text-white/40 font-black text-3xl">
                        0{i + 1}
                      </span>
                    </div>

                    <div className="translate-y-10 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                      <h4 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tighter leading-none">
                        {cat.name}
                      </h4>
                      <div className="flex items-center gap-3 mb-6">
                        <span className="w-10 h-1 bg-blue-500 rounded-full" />
                        <p className="text-xs font-black text-blue-200 uppercase tracking-[0.2em]">
                          {cat.count} Tours
                        </p>
                      </div>

                      {/* Hover reveal button */}
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        <button className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all">
                          Explore Collection <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Destinasi */}
      <section className="py-24 md:py-40 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 md:mb-24">
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-xs md:text-sm font-black text-blue-600 uppercase tracking-[0.4em] mb-4"
              >
                Pilihan Terbaik
              </motion.h2>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight"
              >
                Paket Wisata Terpopuler
              </motion.h3>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <Link
                to="/destinasi"
                className="inline-flex items-center justify-center bg-slate-900 text-white px-10 py-5 rounded-2xl font-black hover:bg-blue-600 transition-all shadow-2xl shadow-slate-900/20 text-base group"
              >
                Lihat Semua Paket{" "}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {bestSellers.map((tour, i) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <TourCard tour={tour} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Gallery Section */}
      <section className="py-20 md:py-32 px-6 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 md:mb-20 gap-8">
            <div className="max-w-2xl">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-block text-blue-600 font-black uppercase tracking-[0.5em] text-[10px] md:text-xs mb-4"
              >
                Visual Stories
              </motion.span>
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter"
              >
                CAPTURED <br /> <span className="text-blue-600">MOMENTS</span>
              </motion.h3>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-500 text-base md:text-lg max-w-sm"
            >
              A glimpse into the raw beauty and vibrant culture of our
              destinations.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[
              {
                url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800",
                title: "Sunset di Toba",
                size: "col-span-1 row-span-1",
              },
              {
                url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800",
                title: "Trekking Leuser",
                size: "col-span-1 row-span-2",
              },
              {
                url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800",
                title: "Sungai Tangkahan",
                size: "col-span-2 row-span-1",
              },
              {
                url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800",
                title: "Budaya Batak",
                size: "col-span-1 row-span-1",
              },
              {
                url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800",
                title: "Air Terjun",
                size: "col-span-1 row-span-1",
              },
              {
                url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800",
                title: "Hutan Tropis",
                size: "col-span-1 row-span-1",
              },
              {
                url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800",
                title: "Satwa Liar",
                size: "col-span-1 row-span-1",
              },
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                onClick={() => setSelectedImage(img)}
                className={cn(
                  "group relative rounded-[2rem] overflow-hidden shadow-xl cursor-pointer bg-slate-100",
                  img.size,
                )}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                  <span className="text-white font-black text-lg tracking-tight mb-1">
                    {img.title}
                  </span>
                  <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">
                    View Full Image
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          >
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full aspect-video md:aspect-auto md:max-h-[80vh] rounded-[2rem] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-full object-contain md:object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <h4 className="text-white text-2xl font-black tracking-tight">
                  {selectedImage.title}
                </h4>
                <p className="text-white/60">WiseTravel Moments</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-7xl mx-auto relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden bg-blue-600 p-10 md:p-24 text-center text-white">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1581467655410-0c2bf55d9d6c?q=80&w=2000&auto=format&fit=crop"
              alt="Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight tracking-tight">
              Siap Menulis Cerita <br className="hidden md:block" /> Petualangan
              Anda?
            </h2>
            <p className="text-base md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Jangan tunda lagi. Dunia sedang menunggu untuk Anda jelajahi.
              Hubungi kami untuk konsultasi gratis.
            </p>
            <a
              href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20bertanya%20tentang%20paket%20wisata%20WiseTravel."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-blue-600 px-10 md:px-16 py-4 md:py-6 rounded-2xl font-black text-base md:text-xl hover:scale-105 transition-transform shadow-2xl shadow-black/20 active:scale-95"
            >
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
