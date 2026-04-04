import { Link } from 'react-router-dom';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { TourPackage } from '@/src/data/packages';

interface TourCardProps {
  tour: TourPackage;
  key?: string | number;
}

export default function TourCard({ tour }: TourCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100"
    >
      <Link to={`/destinasi/${tour.slug}`} className="block relative aspect-[4/3] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        {tour.isBestSeller && (
          <div className="absolute top-4 left-4 bg-amber-400 text-amber-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
            Best Seller
          </div>
        )}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-sm">
          <Clock className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-xs font-bold text-slate-800">{tour.duration}</span>
        </div>
      </Link>

      <div className="p-6">
        <Link to={`/destinasi/${tour.slug}`}>
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
            {tour.title}
          </h3>
        </Link>
        <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">
          {tour.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block mb-0.5">Mulai dari</span>
            <div className="flex items-baseline gap-1">
              <span className="text-blue-600 font-bold text-lg">Rp {tour.price.toLocaleString('id-ID')}</span>
            </div>
          </div>
          
          <Link
            to={`/destinasi/${tour.slug}`}
            className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
