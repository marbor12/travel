import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Heart, Shield, Users, Camera, Compass, Globe, Leaf } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function About() {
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

  return (
    <div ref={containerRef} className="bg-white overflow-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-blue-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Header */}
      <section className="pt-32 md:pt-48 pb-16 md:pb-32 px-6 bg-slate-50 relative overflow-hidden">
        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ 
              x: mousePos.x * 2,
              y: mousePos.y * 2 + Math.sin(Date.now() / 1000) * 10,
              rotate: mousePos.x * 0.5
            }}
            className="absolute top-1/4 left-10 md:left-20 text-blue-600/5"
          >
            <Compass className="w-32 h-32 md:w-48 md:h-48" />
          </motion.div>
          <motion.div
            animate={{ 
              x: -mousePos.x * 3,
              y: -mousePos.y * 3 + Math.cos(Date.now() / 1000) * 15,
              rotate: -mousePos.x * 0.3
            }}
            className="absolute bottom-1/4 right-10 md:right-20 text-blue-600/5"
          >
            <Globe className="w-40 h-40 md:w-64 md:h-64" />
          </motion.div>
          
          <motion.div
            style={{ x: useTransform(scrollYProgress, [0, 0.5], [0, -200]) }}
            className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-black text-slate-900/[0.02] whitespace-nowrap pointer-events-none select-none"
          >
            ABOUT WISETRAVEL
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-slate-900 mb-8 tracking-tight leading-tight">
              Kisah di Balik <br className="hidden md:block" /> <span className="text-blue-600">WiseTravel</span>
            </h1>
            <p className="text-base md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
              Lebih dari sekadar agen perjalanan, kami adalah jembatan antara Anda dan jiwa autentik setiap destinasi.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="relative">
              <div className="rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop"
                  alt="Our Story"
                  className="w-full aspect-[4/5] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600 rounded-3xl -z-10 hidden md:block" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-400 rounded-full blur-2xl opacity-30 -z-10" />
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight">Dedikasi Dua Dekade</h2>
              <div className="space-y-6 text-base md:text-lg text-slate-600 leading-relaxed">
                <p>
                  Berawal dari kecintaan mendalam terhadap alam liar, WiseTravel memulai perjalanan sebagai penyedia layanan wisata lokal independen di awal tahun 2000-an.
                </p>
                <p className="font-bold text-slate-900 border-l-4 border-blue-600 pl-6 italic">
                  "Kami percaya bahwa pariwisata terbaik adalah yang menghormati alam dan memberdayakan masyarakat lokal."
                </p>
                <p>
                  Itulah mengapa setiap paket kami dirancang untuk memberikan dampak positif bagi ekosistem dan ekonomi daerah. Hari ini, WiseTravel telah tumbuh menjadi keluarga besar pemandu-pemandu terbaik yang memiliki satu misi: menunjukkan kepada dunia betapa megahnya keindahan bumi yang kita tinggali.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-40 px-6 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
            <div className="max-w-2xl">
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-none"
              >
                Nilai Utama <span className="text-blue-600">Kami</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-slate-500 text-lg md:text-xl leading-relaxed"
              >
                Landasan kami dalam melayani setiap tamu dengan sepenuh hati, memastikan setiap perjalanan memiliki makna yang mendalam.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="hidden md:block"
            >
              <div className="w-24 h-24 rounded-full border-2 border-slate-100 flex items-center justify-center animate-spin-slow">
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white font-black">WT</div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Value 1: Safety */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-7 group relative overflow-hidden rounded-[3rem] bg-slate-900 p-10 md:p-16 text-white shadow-2xl shadow-slate-900/20"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/30 rounded-full blur-[100px] group-hover:bg-blue-600/40 transition-all duration-700 -mr-20 -mt-20" />
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-10 shadow-xl shadow-blue-600/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter">Keamanan <br /> <span className="text-blue-500">Utama</span></h3>
                <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-md font-medium">
                  Kami tidak pernah berkompromi dengan keselamatan. Semua peralatan dan prosedur kami mengikuti standar internasional untuk memastikan ketenangan pikiran Anda.
                </p>
              </div>
              <div className="absolute bottom-[-10%] right-[-5%] opacity-5 group-hover:opacity-10 transition-opacity duration-700">
                <Shield className="w-64 h-64" />
              </div>
            </motion.div>

            {/* Value 2: Authentic */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-5 group relative overflow-hidden rounded-[3rem] bg-white border-2 border-slate-100 p-10 md:p-12 hover:border-amber-200 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-amber-500/10"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-8 shadow-lg shadow-amber-500/30 group-hover:rotate-12 transition-all duration-500">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-4xl font-black text-slate-900 mb-4 tracking-tighter">Pengalaman <br /> <span className="text-amber-500">Otentik</span></h3>
              <p className="text-slate-500 text-lg leading-relaxed font-medium">
                Kami membawa Anda ke tempat-tempat asli, bertemu orang-orang asli, dan merasakan budaya yang jujur tanpa polesan berlebih.
              </p>
            </motion.div>

            {/* Value 3: Local Empowerment */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-5 group relative overflow-hidden rounded-[3rem] bg-blue-600 p-10 md:p-12 text-white shadow-xl shadow-blue-600/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-8 border border-white/30 group-hover:-translate-y-2 transition-all duration-500">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl md:text-4xl font-black mb-4 tracking-tighter">Pemberdayaan <br /> <span className="text-blue-200">Lokal</span></h3>
                <p className="text-blue-50 text-lg leading-relaxed font-medium">
                  Setiap rupiah yang Anda belanjakan membantu mendukung komunitas lokal dan pelestarian alam di setiap destinasi.
                </p>
              </div>
            </motion.div>

            {/* Value 4: Sustainability */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-7 group relative overflow-hidden rounded-[3rem] bg-slate-50 border-2 border-slate-100 p-10 md:p-16 hover:border-green-200 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-green-500/10"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-10 relative z-10">
                <div className="w-20 h-20 shrink-0 rounded-3xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-xl shadow-green-500/30 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
                  <Leaf className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">Pariwisata <br /> <span className="text-green-600">Berkelanjutan</span></h3>
                  <p className="text-slate-500 text-lg md:text-xl leading-relaxed font-medium">
                    Kami berkomitmen untuk menjaga kelestarian alam dengan menerapkan prinsip 'Leave No Trace' di setiap petualangan kami.
                  </p>
                </div>
              </div>
              <div className="absolute top-[-20%] right-[-10%] opacity-5 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
                <Leaf className="w-80 h-80" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 flex items-center justify-center gap-4 tracking-tight">
              <Camera className="w-8 h-8 md:w-10 md:h-10 text-blue-600" /> Galeri Kebahagiaan
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              'https://images.unsplash.com/photo-1571738342116-6862b3636c60?q=80&w=800',
              'https://images.unsplash.com/photo-1581467655410-0c2bf55d9d6c?q=80&w=800',
              'https://images.unsplash.com/photo-1544965838-54ef8406f868?q=80&w=1000',
              'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?q=80&w=800',
              'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800',
              'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800',
              'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800',
              'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800',
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-[2rem] overflow-hidden shadow-lg"
              >
                <img
                  src={img}
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
