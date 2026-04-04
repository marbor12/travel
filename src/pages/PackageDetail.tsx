import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Calendar, 
  ChevronDown, 
  MessageCircle, 
  ArrowLeft,
  Clock,
  Tag
} from 'lucide-react';
import { useState } from 'react';
import { tourPackages } from '@/src/data/packages';
import { cn } from '@/src/lib/utils';

export default function PackageDetail() {
  const { slug } = useParams();
  const tour = tourPackages.find(p => p.slug === slug);
  const [activeDay, setActiveDay] = useState<number | null>(1);

  if (!tour) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Paket tidak ditemukan</h1>
        <Link to="/destinasi" className="text-emerald-600 font-bold">Kembali ke Destinasi</Link>
      </div>
    );
  }

  const waLink = `https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20${encodeURIComponent(tour.title)},%20apakah%20ada%20jadwal%20kosong%20untuk%20bulan%20depan?`;

  return (
    <div className="bg-white min-h-screen pb-32">
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute bottom-10 left-0 right-0 px-6">
          <div className="max-w-7xl mx-auto">
            <Link to="/destinasi" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-5 h-5" /> Kembali ke Katalog
            </Link>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
            >
              {tour.title}
            </motion.h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <span className="font-bold">{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-blue-400" />
                <span className="font-bold text-xl">Rp {tour.price.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pt-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <section className="mb-16">
            <h2 className="text-2xl font-black text-slate-900 mb-6">Deskripsi Paket</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              {tour.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tour.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="bg-blue-100 p-1 rounded-full shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{h}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <Calendar className="w-7 h-7 text-blue-600" /> Itinerary Perjalanan
            </h2>
            <div className="space-y-4">
              {tour.itinerary.map((item) => (
                <div 
                  key={item.day} 
                  className={cn(
                    "border rounded-3xl transition-all duration-300 overflow-hidden",
                    activeDay === item.day ? "border-blue-200 bg-blue-50/30" : "border-slate-100 bg-white"
                  )}
                >
                  <button
                    onClick={() => setActiveDay(activeDay === item.day ? null : item.day)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg transition-colors",
                        activeDay === item.day ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"
                      )}>
                        {item.day}
                      </div>
                      <h3 className="font-bold text-slate-900 text-lg">{item.title}</h3>
                    </div>
                    <ChevronDown className={cn("w-6 h-6 text-slate-400 transition-transform", activeDay === item.day && "rotate-180")} />
                  </button>
                  {activeDay === item.day && (
                    <div className="px-6 pb-6 pt-0 ml-16">
                      <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{item.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-blue-600" /> Termasuk (Include)
              </h3>
              <ul className="space-y-4">
                {tour.includes.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                <XCircle className="w-6 h-6 text-rose-500" /> Tidak Termasuk (Exclude)
              </h3>
              <ul className="space-y-4">
                {tour.excludes.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Sidebar / CTA */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-slate-900/40">
            <h3 className="text-2xl font-black mb-6">Siap Berangkat?</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Hubungi kami sekarang untuk menanyakan ketersediaan jadwal atau konsultasi kustomisasi paket.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <span className="text-slate-400">Durasi</span>
                <span className="font-bold">{tour.duration}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <span className="text-slate-400">Harga Dasar</span>
                <span className="font-black text-xl text-blue-400">Rp {tour.price.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all active:scale-95"
            >
              <MessageCircle className="w-6 h-6" /> Pesan via WhatsApp
            </a>
            
            <p className="text-center text-[10px] text-white/40 mt-6 uppercase tracking-widest font-bold">
              Respon cepat dalam 30 menit
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-6 right-6 z-40 lg:hidden">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-2xl shadow-blue-600/40 active:scale-95"
        >
          <MessageCircle className="w-6 h-6" /> Pesan Sekarang
        </a>
      </div>
    </div>
  );
}
