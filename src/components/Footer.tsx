import { Compass, Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Compass className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Sumatra<span className="text-blue-500">Explorer</span>
            </span>
          </Link>
          <p className="text-slate-400 leading-relaxed mb-6">
            Menghubungkan Anda dengan keajaiban alam dan kekayaan budaya Sumatera Utara melalui pengalaman yang autentik dan personal.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Navigasi</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="hover:text-blue-500 transition-colors">Beranda</Link></li>
            <li><Link to="/destinasi" className="hover:text-blue-500 transition-colors">Destinasi</Link></li>
            <li><Link to="/tentang" className="hover:text-blue-500 transition-colors">Tentang Kami</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Destinasi Populer</h4>
          <ul className="space-y-4">
            <li><Link to="/destinasi/jelajah-toba-3h2m" className="hover:text-blue-500 transition-colors">Danau Toba</Link></li>
            <li><Link to="/destinasi/bukit-lawang-adventure" className="hover:text-blue-500 transition-colors">Bukit Lawang</Link></li>
            <li><Link to="/destinasi/tangkahan-elephant-sanctuary" className="hover:text-blue-500 transition-colors">Tangkahan</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Kontak Kami</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
              <span>Jl. Merdeka No. 123, Medan, Sumatera Utara</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-500 shrink-0" />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-500 shrink-0" />
              <span>info@sumatraexplorer.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Sumatra Explorer. All rights reserved. Made with ❤️ in North Sumatra.</p>
      </div>
    </footer>
  );
}
