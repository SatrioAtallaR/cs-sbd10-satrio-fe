'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import ProductCard from '../../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/items`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const mappedProducts = response.data.payload.map(item => ({
          id: item.id,
          title: item.name,
          price: item.price,
          description: 'Stok: ' + item.stock,
          image: `/images/${item.name.toLowerCase()}.jpg`
        }));
        setProducts(mappedProducts);
      } catch (error) {
        setProducts([
          { id: 1, title: 'Sepatu', price: 500000, description: 'Sepatu lari', image: '' },
          { id: 2, title: 'Baju', price: 150000, description: 'Baju katun', image: '' },
          { id: 3, title: 'Celana', price: 200000, description: 'Celana jeans', image: '' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="py-12 px-4 max-w-7xl mx-auto animate-fade-in">
        <h1 className="text-3xl font-bold text-blue-900 mb-8 text-center">Products</h1>
        {loading ? (
          <div className="text-center text-slate-600 text-xl font-medium mt-20">Loading data...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                description={item.description}
                image={item.image}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
