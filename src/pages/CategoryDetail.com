import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { tourPackages } from '@/src/data/packages';
import TourCard from '@/src/components/TourCard';
import { ArrowLeft } from 'lucide-react';

const categoryMeta = {
  alam: {
    title: 'Petualangan Alam',
    description: 'Jelajahi keindahan alam liar Sumatera Utara, dari gunung hingga danau.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200',
  },
  budaya: {
    title: 'Budaya & Sejarah',
    description: 'Temukan kekayaan warisan budaya dan sejarah yang mendalam di tanah Sumatera.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200',
  },
  kuliner: {
    title: 'Kuliner Lokal',
    description: 'Nikmati petualangan rasa dengan hidangan khas yang menggugah selera.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200',
  },
  relaksasi: {
    title: 'Relaksasi & Spa',
    description: 'Manjakan diri Anda dengan ketenangan dan perawatan tradisional yang menenangkan.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200',
  },
};

export default function CategoryDetail() {
  const { categoryId } = useParams();
  const meta = categoryMeta[categoryId as keyof typeof categoryMeta];
  const filteredTours = tourPackages.filter(t => t.category === categoryId);

  if (!meta) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Kategori tidak ditemukan</h1>
        <Link to="/" className="text-blue-600 font-bold">Kembali ke Beranda</Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Hero */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img
          src={meta.image}
          alt={meta.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-10 left-0 right-0 px-6">
          <div className="max-w-7xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-5 h-5" /> Kembali
            </Link>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
            >
              {meta.title}
            </motion.h1>
            <p className="text-white/80 text-lg max-w-2xl">{meta.description}</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>

        {filteredTours.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200">
            <p className="text-slate-400 text-lg">Belum ada paket wisata untuk kategori ini.</p>
          </div>
        )}
      </div>
    </div>
  );
}
