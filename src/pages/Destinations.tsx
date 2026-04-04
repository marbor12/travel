import { motion } from 'motion/react';
import { tourPackages } from '@/src/data/packages';
import TourCard from '@/src/components/Tour';

export default function Destinations() {
  return (
    <div className="pt-32 pb-24 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
              Pilih <span className="text-blue-600">Petualangan</span> Anda
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Dari puncak gunung hingga kedalaman danau, temukan paket wisata yang paling sesuai dengan jiwa petualang Anda di Sumatera Utara.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tourPackages.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>

        {tourPackages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">Belum ada paket wisata yang tersedia saat ini.</p>
          </div>
        )}
      </div>
    </div>
  );
}
