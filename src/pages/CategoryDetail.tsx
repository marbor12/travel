import { Link, useParams } from 'react-router-dom';

export default function CategoryDetail() {
  const { categoryId } = useParams();

  return (
    <div className="pt-32 pb-24 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <Link to="/destinasi" className="text-blue-600 hover:text-blue-700 font-bold">
          Kembali ke Destinasi
        </Link>
        <h1 className="text-4xl font-black text-slate-900 mt-6 mb-4 tracking-tight">
          Kategori: {categoryId}
        </h1>
        <p className="text-slate-600">
          Halaman kategori ini belum memiliki konten detail.
        </p>
      </div>
    </div>
  );
}
