import Link from 'next/link';

export default function ProductCard({ id, title, price, description, image }) {
  return (
    <div className="bg-white flex flex-col rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-900 hover:shadow-lg">
      <img src={image || 'https://via.placeholder.com/300x200'} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-blue-900">{title}</h3>
        <p className="text-lg font-semibold text-slate-800 mt-2">Rp {Number(price).toLocaleString('id-ID')}</p>
        <p className="text-slate-600 mt-2 text-sm mb-4">{description}</p>
        <div className="mt-auto">
          <Link href={`/products/${id}`} className="block w-full text-center bg-blue-50 text-blue-900 hover:bg-blue-900 hover:text-white transition-colors duration-300 py-2 rounded-lg font-medium">
            Lihat Detail
          </Link>
        </div>
      </div>
    </div>
  );
}
