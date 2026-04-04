import { motion } from 'motion/react';
import { Heart, Shield, Users, Camera } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="pt-40 pb-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight">
              Kisah di Balik <br /> <span className="text-blue-600">Sumatra Explorer</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
              Lebih dari sekadar agen perjalanan, kami adalah jembatan antara Anda dan jiwa autentik Sumatera Utara.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1544965838-54ef8406f868?q=80&w=1000&auto=format&fit=crop"
                alt="Our Story"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-8">Dedikasi Dua Dekade</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Berawal dari kecintaan mendalam terhadap alam liar Sumatera, pendiri kami memulai perjalanan sebagai pemandu lokal independen di awal tahun 2000-an.
                </p>
                <p>
                  Kami percaya bahwa pariwisata terbaik adalah yang menghormati alam dan memberdayakan masyarakat lokal. Itulah mengapa setiap paket kami dirancang untuk memberikan dampak positif bagi ekosistem dan ekonomi daerah.
                </p>
                <p>
                  Hari ini, Sumatra Explorer telah tumbuh menjadi keluarga besar pemandu-pemandu terbaik yang memiliki satu misi: menunjukkan kepada dunia betapa megahnya tanah kelahiran kami.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4">Nilai Utama Kami</h2>
            <p className="text-slate-400">Landasan kami dalam melayani setiap tamu.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Shield className="w-10 h-10 text-blue-500" />,
                title: 'Keamanan Utama',
                desc: 'Kami tidak pernah berkompromi dengan keselamatan. Semua peralatan dan prosedur kami mengikuti standar internasional.'
              },
              {
                icon: <Heart className="w-10 h-10 text-blue-500" />,
                title: 'Pengalaman Otentik',
                desc: 'Kami membawa Anda ke tempat-tempat asli, bertemu orang-orang asli, dan merasakan budaya yang jujur.'
              },
              {
                icon: <Users className="w-10 h-10 text-blue-500" />,
                title: 'Pemberdayaan Lokal',
                desc: 'Setiap rupiah yang Anda belanjakan membantu mendukung komunitas lokal dan pelestarian alam.'
              }
            ].map((v, i) => (
              <div key={i} className="text-center p-8 rounded-3xl bg-white/5 border border-white/10">
                <div className="flex justify-center mb-6">{v.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{v.title}</h3>
                <p className="text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <Camera className="w-8 h-8 text-blue-600" /> Galeri Kebahagiaan
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1571738342116-6862b3636c60?q=80&w=800',
              'https://images.unsplash.com/photo-1581467655410-0c2bf55d9d6c?q=80&w=800',
              'https://images.unsplash.com/photo-1544965838-54ef8406f868?q=80&w=800',
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800',
              'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800',
              'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800',
              'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800',
              'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800',
            ].map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="aspect-square rounded-3xl overflow-hidden shadow-sm"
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
