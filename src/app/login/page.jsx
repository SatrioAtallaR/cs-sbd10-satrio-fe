'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Link from 'next/link';
import Navbar from '../../components/Navbar';

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, { email: identifier, password });
      localStorage.setItem('token', response.data.payload.token);
      localStorage.setItem('user', JSON.stringify(response.data.payload.user));
      router.push('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || error.message || 'Login error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="py-12 animate-fade-in">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">Login</h2>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-800 mb-1">Username atau Email</label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="border border-slate-300 rounded-md px-3 py-2 w-full focus:ring-1 focus:ring-blue-900 focus:border-blue-900 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-800 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-slate-300 rounded-md px-3 py-2 w-full focus:ring-1 focus:ring-blue-900 focus:border-blue-900 focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-blue-900 text-white w-full py-2 mt-4 rounded-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg font-medium"
            >
              Submit
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link href="/register" className="text-sm text-slate-600 hover:text-blue-900">
              Belum punya akun? Register di sini
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
