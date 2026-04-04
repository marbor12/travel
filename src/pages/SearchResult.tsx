import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { tourPackages } from '@/src/data/packages';
import TourCard from '@/src/components/Tour';
import { ArrowLeft, Search as SearchIcon, MapPin, Calendar, Users } from 'lucide-react';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const location = searchParams.get('location') || '';
  const date = searchParams.get('date') || '';
  const guests = searchParams.get('guests') || '';

  const filteredTours = tourPackages.filter(tour => {
    const matchesLocation = tour.location.toLowerCase().includes(location.toLowerCase()) || 
                           tour.title.toLowerCase().includes(location.toLowerCase());
    // Simplified date and guest logic for demo
    return matchesLocation;
  });

  return (
    <div className="pt-32 pb-24 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6 transition-colors font-bold">
            <ArrowLeft className="w-5 h-5" /> Kembali
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">
                Hasil Pencarian
              </h1>
              <div className="flex flex-wrap gap-4">
                {location && (
                  <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold">
                    <MapPin className="w-4 h-4" /> {location}
                  </div>
                )}
                {date && (
                  <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold">
                    <Calendar className="w-4 h-4" /> {date}
                  </div>
                )}
                {guests && (
                  <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold">
                    <Users className="w-4 h-4" /> {guests} Tamu
                  </div>
                )}
              </div>
            </div>
            <p className="text-slate-500 font-bold">
              Ditemukan {filteredTours.length} paket wisata
            </p>
          </div>
        </div>

        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-slate-200">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <SearchIcon className="w-8 h-8 text-slate-300" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Tidak Ada Hasil</h2>
            <p className="text-slate-500 mb-8">Maaf, kami tidak menemukan paket yang sesuai dengan kriteria Anda.</p>
            <Link to="/destinasi" className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-colors">
              Lihat Semua Paket
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
