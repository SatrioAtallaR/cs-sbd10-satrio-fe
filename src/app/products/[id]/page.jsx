'use client';
import { useState, useEffect, use } from 'react';
import axios from 'axios';
import Navbar from '../../../components/Navbar';
import Link from 'next/link';

export default function ProductDetail({ params }) {
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const getProductDescription = (name) => {
    const productName = name.toLowerCase();
    if (productName.includes('laptop')) return "Laptop gaming dan produktivitas kelas atas dengan prosesor generasi terbaru dan grafis diskrit performa tinggi. Dilengkapi layar bezel-less dengan refresh rate tinggi untuk visual yang mulus, sistem pendingin canggih, serta baterai tahan lama. Sangat cocok untuk rendering video, 3D modeling, hingga bermain game AAA rata kanan.";
    if (productName.includes('monitor')) return "Tingkatkan pengalaman visual Anda dengan monitor IPS 24-inci beresolusi FHD. Memiliki color gamut sRGB 99% yang akurat untuk desain grafis, response time 1ms, dan refresh rate 144Hz yang memberikan keunggulan kompetitif saat bermain game. Desain nyaris tanpa bingkai (borderless) membuatnya ideal untuk setup multi-monitor.";
    if (productName.includes('loafers')) return "Sepatu Loafers pria berdesain klasik dan elegan, terbuat dari 100% material kulit sapi asli (Genuine Leather) dengan finishing premium. Dilengkapi insole berbahan memory foam yang sangat empuk dan outsole karet anti-slip untuk kenyamanan melangkah sepanjang hari. Cocok untuk acara formal maupun smart-casual.";
    if (productName.includes('baggy jeans')) return "Celana Baggy Jeans berpotongan loose-fit ala streetwear tahun 90-an. Terbuat dari material denim non-stretch 14oz berkualitas tinggi yang tebal, awet, namun tetap nyaman dipakai bergerak. Menggunakan teknik washed-denim khusus untuk menghasilkan tekstur warna fading yang natural dan berkarakter.";
    if (productName.includes('keyboard')) return "Keyboard mekanikal custom layout 75% dengan body full-aluminium yang kokoh. Dibekali fitur hot-swappable socket, peredam suara gasket-mount untuk suara ketikan yang 'thocky', serta keycaps berbahan PBT double-shot yang anti-pudar. Mendukung kustomisasi via software QMK/VIA sepenuhnya.";
    if (productName.includes('mouse')) return "Mouse wireless super ringan dengan sensor optik presisi tinggi mencapai 12.000 DPI. Desain ergonomis yang sangat nyaman untuk genggaman claw maupun palm grip, switch tahan hingga 50 juta kali klik, dan konektivitas nirkabel tanpa delay. Baterai efisien yang mampu bertahan hingga berbulan-bulan.";
    return `Tingkatkan produktivitas Anda dengan ${name} berkualitas tinggi ini. Dirancang dengan material premium untuk memberikan kenyamanan dan performa maksimal untuk penggunaan sehari-hari. Dapatkan segera selagi stok masih tersedia!`;
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/items/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setProduct(response.data.payload);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="py-12 px-4 max-w-7xl mx-auto text-center mt-20 text-slate-600 text-xl font-medium animate-pulse">Loading detail...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="py-12 px-4 max-w-7xl mx-auto text-center mt-20 text-red-600 text-xl font-medium">Produk tidak ditemukan</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="py-12 px-4 max-w-5xl mx-auto animate-fade-in">
        <Link href="/products" className="inline-flex items-center text-blue-900 hover:underline mb-8 font-medium">
          &larr; Kembali ke Daftar Produk
        </Link>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 p-8 flex items-center justify-center bg-slate-100 relative">
            <img 
              src={`/images/${product.name.toLowerCase()}.jpg`} 
              onError={(e) => { e.target.src = 'https://via.placeholder.com/500x500'; }} 
              alt={product.name} 
              className="max-w-full h-auto rounded-lg shadow-sm mix-blend-multiply" 
            />
          </div>
          <div className="md:w-1/2 p-8 flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">{product.name}</h1>
            <p className="text-2xl font-semibold text-blue-900 mb-6">Rp {product.price.toLocaleString('id-ID')}</p>
            
            <div className="mb-6">
              <h3 className="text-sm font-medium text-slate-800 mb-2">Deskripsi Produk</h3>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {getProductDescription(product.name)}
              </p>
            </div>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-slate-100 px-4 py-2 rounded-lg text-slate-700 font-medium text-sm border border-slate-200">
                Sisa Stok: <span className="font-bold text-slate-900">{product.stock} unit</span>
              </div>
            </div>

            <button className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:ring-4 focus:ring-blue-200">
              Beli Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
