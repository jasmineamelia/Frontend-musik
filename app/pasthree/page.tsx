'use client';

import React from "react";
import { Pacifico } from "next/font/google";

const pacifico = Pacifico({ subsets: ['latin'], weight: '400' });

export default function LoginPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // proses login
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e9f7f3] to-[#cce3dc] overflow-y-auto font-sans relative">

      {/* Wave top border */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden">
        <svg className="w-full h-24" viewBox="0 0 500 150" preserveAspectRatio="none">
          <path d="M0.00,49.98 C150.00,150.00 349.65,-49.98 500.00,49.98 L500.00,150.00 L0.00,150.00 Z" style={{ fill: '#fef9f5' }}></path>
        </svg>
      </div>

      {/* Login Box */}
      <div className="flex items-center justify-center pt-20 px-4 z-10 relative">
        <div className="bg-white rounded-[30px] shadow-xl w-full max-w-md p-8 relative border-4 border-dashed border-[#d6ede3]">
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-[#f7c8a9] rounded-full flex items-center justify-center shadow-md">
            <span className="text-white text-3xl font-bold">🍰</span>
          </div>

          <h2 className={`${pacifico.className} text-3xl font-extrabold text-center text-[#2e5f4d] mt-10 mb-6 tracking-wide`}>
            Welcome Back!
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-[#4a7762] font-semibold mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-[#d6ede3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#aad7c7] bg-[#f4faf8]"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[#4a7762] font-semibold mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-2 border border-[#d6ede3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#aad7c7] bg-[#f4faf8]"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#f7bfa0] to-[#f5a87d] hover:from-[#f5b18c] hover:to-[#f2946a] text-white font-bold py-2 rounded-xl transition duration-200 shadow-lg"
            >
              Log In
            </button>
          </form>

          <p className="text-center text-sm text-[#4a7762] mt-4">
            Don't have an account? <a href="#" className="underline font-medium">Sign up</a>
          </p>
        </div>
      </div>

      {/* Section Menu (background gradient + pola garis diagonal) */}
      <section
        className="mt-32 min-h-[80vh] px-10 py-16 rounded-t-[60px] relative z-10 max-w-6xl mx-auto
                   bg-gradient-to-tr from-[#f9f7f1] via-[#dbe9e4] to-[#f1f4f3] overflow-hidden"
      >
        {/* Pola garis diagonal dengan SVG */}
        <svg
          className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <defs>
            <pattern
              id="lines"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1="0" y="0" x2="0" y2="10" stroke="#aac7b5" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#lines)" />
        </svg>

        <h2 className={`${pacifico.className} text-5xl font-extrabold text-[#2e5f4d] mb-10 tracking-wide text-center relative z-20`}>
          Menu Kami
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative z-20">
          {/* Semua item menu */}
          <div className="bg-[#f4faf8] p-8 rounded-3xl shadow-lg border border-[#d6ede3] flex flex-col justify-between">
            <h3 className="text-2xl font-semibold text-[#4a7762] mb-4">Kue Coklat</h3>
            <p className="text-[#4a7762] text-base mb-6">
              Kue lezat dengan coklat premium dan tekstur lembut yang memanjakan lidah.
            </p>
            <button className="self-start px-5 py-2 bg-gradient-to-r from-[#f7bfa0] to-[#f5a87d] text-white rounded-xl font-semibold shadow-md hover:from-[#f5b18c] hover:to-[#f2946a] transition duration-200">
              Lihat Detail
            </button>
          </div>

          <div className="bg-[#f4faf8] p-8 rounded-3xl shadow-lg border border-[#d6ede3] flex flex-col justify-between">
            <h3 className="text-2xl font-semibold text-[#4a7762] mb-4">Cupcake Vanila</h3>
            <p className="text-[#4a7762] text-base mb-6">
              Cupcake manis dengan aroma vanila harum dan topping krim yang lembut.
            </p>
            <button className="self-start px-5 py-2 bg-gradient-to-r from-[#f7bfa0] to-[#f5a87d] text-white rounded-xl font-semibold shadow-md hover:from-[#f5b18c] hover:to-[#f2946a] transition duration-200">
              Lihat Detail
            </button>
          </div>

          <div className="bg-[#f4faf8] p-8 rounded-3xl shadow-lg border border-[#d6ede3] flex flex-col justify-between">
            <h3 className="text-2xl font-semibold text-[#4a7762] mb-4">Macaron</h3>
            <p className="text-[#4a7762] text-base mb-6">
              Manisan khas Perancis dengan tekstur renyah dan isi lembut penuh warna.
            </p>
            <button className="self-start px-5 py-2 bg-gradient-to-r from-[#f7bfa0] to-[#f5a87d] text-white rounded-xl font-semibold shadow-md hover:from-[#f5b18c] hover:to-[#f2946a] transition duration-200">
              Lihat Detail
            </button>
          </div>

          <div className="bg-[#f4faf8] p-8 rounded-3xl shadow-lg border border-[#d6ede3] flex flex-col justify-between">
            <h3 className="text-2xl font-semibold text-[#4a7762] mb-4">Cheesecake</h3>
            <p className="text-[#4a7762] text-base mb-6">
              Cheesecake krim lembut dengan rasa keju kaya dan tekstur lembut yang memikat.
            </p>
            <button className="self-start px-5 py-2 bg-gradient-to-r from-[#f7bfa0] to-[#f5a87d] text-white rounded-xl font-semibold shadow-md hover:from-[#f5b18c] hover:to-[#f2946a] transition duration-200">
              Lihat Detail
            </button>
          </div>

          <div className="bg-[#f4faf8] p-8 rounded-3xl shadow-lg border border-[#d6ede3] flex flex-col justify-between">
            <h3 className="text-2xl font-semibold text-[#4a7762] mb-4">Tart Buah</h3>
            <p className="text-[#4a7762] text-base mb-6">
              Tart renyah dengan topping buah segar pilihan, manis dan segar.
            </p>
            <button className="self-start px-5 py-2 bg-gradient-to-r from-[#f7bfa0] to-[#f5a87d] text-white rounded-xl font-semibold shadow-md hover:from-[#f5b18c] hover:to-[#f2946a] transition duration-200">
              Lihat Detail
            </button>
          </div>

          <div className="bg-[#f4faf8] p-8 rounded-3xl shadow-lg border border-[#d6ede3] flex flex-col justify-between">
            <h3 className="text-2xl font-semibold text-[#4a7762] mb-4">Brownies</h3>
            <p className="text-[#4a7762] text-base mb-6">
              Brownies coklat dengan tekstur moist dan rasa manis yang pas.
            </p>
            <button className="self-start px-5 py-2 bg-gradient-to-r from-[#f7bfa0] to-[#f5a87d] text-white rounded-xl font-semibold shadow-md hover:from-[#f5b18c] hover:to-[#f2946a] transition duration-200">
              Lihat Detail
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
