'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  };

  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center p-4 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200">
      <div className="text-blue-900 font-extrabold tracking-tight text-2xl">
        <Link href="/">Toko Kalcer</Link>
      </div>
      <div className="flex gap-4 items-center">
        <Link href="/products" className="text-slate-800 hover:text-blue-900 font-medium">Products</Link>
        {user ? (
          <>
            <Link href="/dashboard" className="text-slate-800 hover:text-blue-900 font-medium flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 text-blue-900 rounded-full flex items-center justify-center font-bold text-sm">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:inline font-bold">{user.username}</span>
            </Link>
            <button onClick={handleLogout} className="text-red-600 hover:text-red-800 font-medium">Logout</button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-slate-800 hover:text-blue-900 font-medium">Login</Link>
            <Link href="/register" className="text-slate-800 hover:text-blue-900 font-medium">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
