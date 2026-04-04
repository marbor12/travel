export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  id: string;
  title: string;
  slug: string;
  duration: string;
  price: number;
  image: string;
  description: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  itinerary: ItineraryItem[];
  isBestSeller?: boolean;
  category: 'alam' | 'budaya' | 'kuliner' | 'relaksasi';
  location: string;
}

export const tourPackages: TourPackage[] = [
  {
    id: '1',
    title: 'Jelajah Danau Toba & Samosir',
    slug: 'jelajah-toba-3h2m',
    duration: '3 Hari 2 Malam',
    price: 1500000,
    image: 'https://images.unsplash.com/photo-1571738342116-6862b3636c60?q=80&w=1000&auto=format&fit=crop',
    description: 'Nikmati keindahan magis Danau Toba, danau vulkanik terbesar di dunia. Jelajahi Pulau Samosir, pelajari budaya Batak, dan nikmati kuliner lokal yang autentik.',
    highlights: ['Wisata Budaya Tomok & Simanindo', 'Bukit Holbung (Bukit Teletubbies)', 'Air Terjun Sipiso-piso', 'Makan Malam Romantis di Tepi Danau'],
    includes: ['Transportasi AC', 'Hotel Bintang 3', 'Makan 3x Sehari', 'Tiket Masuk Wisata', 'Pemandu Wisata Lokal'],
    excludes: ['Tiket Pesawat', 'Pengeluaran Pribadi', 'Tips Guide'],
    isBestSeller: true,
    category: 'alam',
    location: 'Danau Toba',
    itinerary: [
      { 
        day: 1, 
        title: 'Kedatangan & Transfer ke Parapat', 
        description: '09:00 - 10:00: Penjemputan di Bandara Kualanamu oleh tim Sumatra Explorer.\n10:00 - 13:00: Perjalanan menuju Parapat via Pematang Siantar.\n13:00 - 14:00: Makan siang di restoran lokal yang menyajikan hidangan khas.\n14:00 - 15:00: Singgah di Toko Paten untuk mencicipi snack legendaris Siantar.\n16:00 - 17:00: Tiba di Parapat, proses check-in hotel.\n17:00 - 19:00: Waktu bebas menikmati sunset di tepi Danau Toba.\n19:00 - 20:00: Makan malam di hotel/restoran lokal.' 
      },
      { 
        day: 2, 
        title: 'Eksplorasi Pulau Samosir & Bukit Holbung', 
        description: '08:00 - 09:00: Sarapan di hotel.\n09:00 - 10:00: Menyeberang ke Pulau Samosir dengan kapal motor.\n10:00 - 12:00: Mengunjungi Desa Tomok (Makam Raja Sidabutar) & Simanindo (Tarian Sigale-gale).\n12:00 - 13:00: Makan siang di tepi danau Samosir.\n13:00 - 15:00: Perjalanan menuju Bukit Holbung.\n15:00 - 17:30: Trekking ringan dan menikmati panorama 360 derajat Danau Toba.\n18:00 - 19:00: Kembali ke hotel.\n19:30: Makan malam bersama.' 
      },
      { 
        day: 3, 
        title: 'Air Terjun Sipiso-piso & Kepulangan', 
        description: '08:00 - 09:00: Sarapan dan check-out hotel.\n09:00 - 11:00: Perjalanan menuju Air Terjun Sipiso-piso.\n11:00 - 12:30: Menikmati kemegahan air terjun setinggi 120 meter.\n12:30 - 13:30: Makan siang di area Sipiso-piso.\n13:30 - 15:00: Singgah di Pasar Buah Berastagi untuk belanja oleh-oleh.\n15:00 - 18:00: Perjalanan kembali ke Medan/Bandara Kualanamu.\n18:00: Pengantaran akhir dan tour selesai.' 
      }
    ]
  },
  {
    id: '2',
    title: 'Petualangan Orangutan Bukit Lawang',
    slug: 'bukit-lawang-adventure',
    duration: '2 Hari 1 Malam',
    price: 1200000,
    image: 'https://images.unsplash.com/photo-1581467655410-0c2bf55d9d6c?q=80&w=1000&auto=format&fit=crop',
    description: 'Masuk ke jantung Taman Nasional Gunung Leuser untuk melihat Orangutan Sumatera di habitat aslinya. Pengalaman trekking hutan yang tak terlupakan.',
    highlights: ['Jungle Trekking', 'Melihat Orangutan Liar', 'River Tubing di Sungai Bahorok', 'Camping di Hutan (Opsional)'],
    includes: ['Izin Masuk Taman Nasional', 'Pemandu Trekking Bersertifikat', 'Makan Siang di Hutan', 'Perlengkapan Tubing'],
    excludes: ['Hotel (Bisa diatur)', 'Transportasi ke Bukit Lawang', 'Tips'],
    isBestSeller: true,
    category: 'alam',
    location: 'Bukit Lawang',
    itinerary: [
      { 
        day: 1, 
        title: 'Jungle Trekking & Pengamatan Orangutan', 
        description: '08:30 - 09:00: Briefing keselamatan oleh pemandu bersertifikat.\n09:00 - 12:00: Memulai trekking masuk ke Taman Nasional Gunung Leuser.\n12:00 - 13:00: Makan siang ala piknik di tengah hutan tropis.\n13:00 - 15:30: Melanjutkan pengamatan Orangutan dan satwa liar lainnya.\n15:30 - 16:30: Perjalanan kembali ke desa Bukit Lawang.\n17:00: Tiba di penginapan, waktu bebas.' 
      },
      { 
        day: 2, 
        title: 'River Tubing & Eksplorasi Desa', 
        description: '08:00 - 09:00: Sarapan santai di tepi sungai.\n09:30 - 11:00: Aktivitas River Tubing menyusuri sungai Bahorok.\n11:00 - 12:30: Eksplorasi desa dan interaksi dengan warga lokal.\n12:30 - 13:30: Makan siang perpisahan.\n14:00: Persiapan kepulangan dan tour selesai.' 
      }
    ]
  },
  {
    id: '3',
    title: 'Wisata Tangkahan: Gajah & Sungai',
    slug: 'tangkahan-elephant-sanctuary',
    duration: '1 Hari Full',
    price: 850000,
    image: 'https://images.unsplash.com/photo-1544965838-54ef8406f868?q=80&w=1000&auto=format&fit=crop',
    description: 'Kunjungi "The Hidden Paradise" Tangkahan. Mandikan gajah di sungai yang jernih dan nikmati ketenangan hutan hujan Sumatera.',
    highlights: ['Memandikan Gajah', 'Berenang di Sungai Jernih', 'Jembatan Gantung Ikonik', 'Suasana Hutan yang Tenang'],
    includes: ['Transportasi Medan-Tangkahan PP', 'Aktivitas Gajah', 'Makan Siang', 'Guide Lokal'],
    excludes: ['Pengeluaran Pribadi', 'Tips'],
    category: 'alam',
    location: 'Tangkahan',
    itinerary: [
      { 
        day: 1, 
        title: 'One Day Tangkahan Adventure', 
        description: '05:00 - 09:00: Perjalanan dari Medan menuju Tangkahan.\n09:00 - 10:30: Aktivitas memandikan gajah di sungai Batang Serangan.\n10:30 - 12:00: Waktu bebas berenang di sungai jernih.\n12:00 - 13:00: Makan siang di restoran tepi sungai.\n13:00 - 15:00: Eksplorasi jembatan gantung dan trekking ke air terjun kecil.\n15:30 - 19:30: Perjalanan kembali ke Medan.' 
      }
    ]
  },
  {
    id: '4',
    title: 'Medan City & Heritage Tour',
    slug: 'medan-city-tour',
    duration: '1 Hari Full',
    price: 500000,
    image: 'https://images.unsplash.com/photo-1626244994271-96860368147d?q=80&w=1000&auto=format&fit=crop',
    description: 'Jelajahi sejarah dan kuliner Kota Medan. Dari Istana Maimun yang megah hingga kelezatan Durian Ucok.',
    highlights: ['Istana Maimun', 'Tjong A Fie Mansion', 'Masjid Raya Al-Mashun', 'Wisata Kuliner Medan'],
    includes: ['Mobil & Driver', 'BBM & Parkir', 'Tiket Masuk Objek Wisata'],
    excludes: ['Makan (Bebas pilih kuliner)', 'Tips'],
    category: 'budaya',
    location: 'Medan',
    itinerary: [
      { 
        day: 1, 
        title: 'Eksplorasi Sejarah & Rasa Kota Medan', 
        description: '09:00 - 10:30: Mengunjungi kemegahan Istana Maimun.\n10:30 - 11:30: Wisata religi di Masjid Raya Al-Mashun.\n11:30 - 13:00: Makan siang kuliner legendaris (Soto Medan/Mie Aceh).\n13:00 - 14:30: Mengunjungi Tjong A Fie Mansion.\n14:30 - 16:30: Belanja oleh-oleh khas Medan (Bolu Meranti/Bika Ambon).\n16:30 - 18:00: Menikmati Durian Ucok sebagai penutup tour.' 
      }
    ]
  }
];
