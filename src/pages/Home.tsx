import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Map, CalendarCheck, Star, Search, MapPin, Calendar, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { tourPackages } from '@/src/data/packages';
import TourCard from '@/src/components/Tour';
import { cn } from '@/src/lib/utils';
import { useState } from 'react';

export default function Home() {
  const bestSellers = tourPackages.filter(p => p.isBestSeller);
  const navigate = useNavigate();
  
  const [searchData, setSearchData] = useState({
    location: 'Danau Toba',
    date: '',
    guests: '2'
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchData.location) params.append('location', searchData.location);
    if (searchData.date) params.append('date', searchData.date);
    if (searchData.guests) params.append('guests', searchData.guests);
    navigate(`/cari?${params.toString()}`);
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1571738342116-6862b3636c60?q=80&w=2000&auto=format&fit=crop"
            alt="Lake Toba"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-slate-900/95" />
        </div>

        <div className="relative z-10 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-blue-500/20 backdrop-blur-md text-blue-400 text-xs font-black uppercase tracking-[0.3em] px-4 py-2 rounded-full mb-6 border border-blue-500/30">
              Authentic North Sumatra
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1] tracking-tight">
              Explore the World, <br />
              <span className="text-blue-400">One Trip</span> at a Time.
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Discover breathtaking adventures, explore hidden gems, and create lifelong memories with Sumatra Explorer—your trusted partner for unique travel.
            </p>
            
            {/* Search Bar Functional */}
            <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-2xl p-2 rounded-[2rem] border border-white/20 shadow-2xl mb-12 hidden md:block">
              <div className="grid grid-cols-4 gap-2">
                <div className="flex items-center gap-3 px-6 py-4 border-r border-white/10 text-left">
                  <MapPin className="w-5 h-5 text-blue-400" />
                  <div className="flex-grow">
                    <div className="text-[10px] uppercase font-black text-white/50 tracking-widest">Lokasi</div>
                    <input 
                      type="text" 
                      value={searchData.location}
                      onChange={(e) => setSearchData({...searchData, location: e.target.value})}
                      className="bg-transparent border-none text-sm font-bold text-white focus:ring-0 p-0 w-full placeholder:text-white/30"
                      placeholder="Cari lokasi..."
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 px-6 py-4 border-r border-white/10 text-left">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  <div className="flex-grow">
                    <div className="text-[10px] uppercase font-black text-white/50 tracking-widest">Tanggal</div>
                    <input 
                      type="date" 
                      value={searchData.date}
                      onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                      className="bg-transparent border-none text-sm font-bold text-white focus:ring-0 p-0 w-full [color-scheme:dark]"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 px-6 py-4 border-r border-white/10 text-left">
                  <Users className="w-5 h-5 text-blue-400" />
                  <div className="flex-grow">
                    <div className="text-[10px] uppercase font-black text-white/50 tracking-widest">Tamu</div>
                    <input 
                      type="number" 
                      value={searchData.guests}
                      onChange={(e) => setSearchData({...searchData, guests: e.target.value})}
                      className="bg-transparent border-none text-sm font-bold text-white focus:ring-0 p-0 w-full"
                      min="1"
                    />
                  </div>
                </div>
                <button
                  onClick={handleSearch}
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl flex items-center justify-center gap-2 font-bold transition-all active:scale-95"
                >
                  <Search className="w-5 h-5" /> Cari Paket
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:hidden">
              <Link
                to="/destinasi"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-blue-600/40 flex items-center justify-center gap-2 active:scale-95"
              >
                Jelajahi Sekarang <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 grid grid-cols-4 gap-8">
            {[
              { label: 'Wisatawan Puas', value: '5,000+' },
              { label: 'Destinasi Unik', value: '50+' },
              { label: 'Tahun Pengalaman', value: '20+' },
              { label: 'Pemandu Lokal', value: '15+' },
            ].map((stat, i) => (
              <div key={i} className="text-center border-r border-white/10 last:border-0">
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-xs font-bold text-white/50 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Mengapa Memilih Kami</h2>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900">Pengalaman yang Berbeda</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
                title: 'Dipandu Ahli Lokal',
                desc: 'Pemandu kami adalah warga lokal yang mengenal setiap sudut Sumatera Utara seperti rumah sendiri.'
              },
              {
                icon: <Map className="w-8 h-8 text-blue-600" />,
                title: 'Rute Anti-Mainstream',
                desc: 'Bukan sekadar tempat wisata populer, kami membawa Anda ke permata tersembunyi yang jarang dikunjungi.'
              },
              {
                icon: <CalendarCheck className="w-8 h-8 text-blue-600" />,
                title: 'Jadwal Fleksibel',
                desc: 'Kami memahami setiap pelancong unik. Paket kami dapat disesuaikan dengan keinginan dan ritme Anda.'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-blue-50 hover:border-blue-100 transition-all group"
              >
                <div className="mb-6 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Profil Singkat Section */}
      <section className="py-24 px-6 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                alt="Local Guide"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-3xl shadow-xl z-20 hidden sm:block">
              <div className="text-4xl font-black mb-1">20+</div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-80">Tahun Pengalaman</div>
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-50 -z-10" />
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Sosok di Balik Layanan</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
              Dedikasi untuk <br /> Pariwisata Lokal
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              "Sumatera Utara bukan hanya tentang tempat, tapi tentang cerita dan orang-orangnya. Saya telah menghabiskan dua dekade menjelajahi hutan, mendaki gunung, dan bercengkerama dengan masyarakat adat untuk memastikan setiap tamu saya mendapatkan pengalaman yang paling jujur."
            </p>
            <div className="flex items-center gap-4 mb-10">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <span className="text-slate-400 font-medium">Dipercaya oleh ribuan wisatawan</span>
            </div>
            <Link
              to="/tentang"
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all"
            >
              Baca Cerita Kami <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tour Categories - Redesigned for better visual appeal */}
      <section className="py-32 px-6 bg-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 -ml-48 -mb-48" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-block text-blue-600 font-black uppercase tracking-[0.4em] text-xs mb-4"
              >
                Pilih Petualanganmu
              </motion.span>
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-black text-slate-900 leading-tight"
              >
                Temukan Kategori Wisata <br /> Yang <span className="text-blue-600">Paling Cocok</span> Untukmu
              </motion.h3>
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-500 md:max-w-xs leading-relaxed"
            >
              Dari puncak gunung yang menantang hingga ketenangan budaya lokal, kami punya segalanya.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                id: 'alam',
                name: 'Petualangan Alam', 
                image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800',
                icon: '🏔️', 
                count: 12,
                color: 'bg-blue-500'
              },
              { 
                id: 'budaya',
                name: 'Budaya & Sejarah', 
                image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800',
                icon: '🏛️', 
                count: 8,
                color: 'bg-amber-500'
              },
              { 
                id: 'kuliner',
                name: 'Kuliner Lokal', 
                image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800',
                icon: '🍲', 
                count: 15,
                color: 'bg-rose-500'
              },
              { 
                id: 'relaksasi',
                name: 'Relaksasi & Spa', 
                image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800',
                icon: '💆', 
                count: 5,
                color: 'bg-teal-500'
              },
            ].map((cat, i) => (
              <Link 
                key={i}
                to={`/kategori/${cat.id}`}
                className="group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl shadow-slate-200/50"
              >
                {/* Background Image */}
                <img 
                  src={cat.image} 
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500", cat.color)} />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl mb-6 border border-white/30 shadow-xl">
                      {cat.icon}
                    </div>
                    <h4 className="text-2xl font-black text-white mb-2 tracking-tight">
                      {cat.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-[2px] bg-blue-400 rounded-full" />
                      <p className="text-sm font-bold text-blue-100 uppercase tracking-widest">
                        {cat.count} Paket Tersedia
                      </p>
                    </div>
                  </div>
                  
                  {/* Hover reveal content */}
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <button className="text-white text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
                      Lihat Detail <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Destinasi */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Pilihan Terbaik</h2>
              <h3 className="text-3xl md:text-4xl font-black text-slate-900">Paket Wisata Terpopuler</h3>
            </div>
            <Link
              to="/destinasi"
              className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-slate-900/10"
            >
              Lihat Semua Paket
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bestSellers.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Gallery Section Inspired by Reference 1 */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Galeri Terbaru</h2>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900">Momen Tak Terlupakan</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800', title: 'Sunset di Toba' },
              { url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800', title: 'Trekking Leuser' },
              { url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800', title: 'Sungai Tangkahan' },
              { url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800', title: 'Budaya Batak' },
              { url: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800', title: 'Air Terjun' },
              { url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800', title: 'Hutan Tropis' },
              { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800', title: 'Satwa Liar' },
              { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800', title: 'Pemandangan Alam' },
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative aspect-square rounded-3xl overflow-hidden shadow-lg"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-bold text-sm">{img.title}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden bg-blue-600 p-12 md:p-24 text-center text-white">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1581467655410-0c2bf55d9d6c?q=80&w=2000&auto=format&fit=crop"
              alt="Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Siap Menulis Cerita <br /> Petualangan Anda?
            </h2>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
              Jangan tunda lagi. Sumatera Utara sedang menunggu untuk Anda jelajahi. Hubungi kami untuk konsultasi gratis.
            </p>
            <a
              href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20bertanya%20tentang%20paket%20wisata%20Sumatera%20Utara."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-blue-600 px-12 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-2xl shadow-black/20"
            >
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
