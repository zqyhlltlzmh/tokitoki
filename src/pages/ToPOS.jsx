import React from 'react';
import { Link } from 'react-router-dom';
import { Receipt, Warehouse, BarChart4, Users2, Smartphone, ShieldCheck, HelpCircle } from 'lucide-react';

export default function ToPOS() {
  const features = [
    {
      title: 'Manajemen Penjualan',
      desc: 'Proses transaksi yang cepat dan akurat dengan interface yang user-friendly dan support berbagai metode pembayaran.',
      icon: <Receipt className="w-8 h-8 text-white" />,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Kontrol Inventori',
      desc: 'Kelola stok barang secara real-time dengan notifikasi otomatis untuk stok minimum dan laporan pergerakan barang.',
      icon: <Warehouse className="w-8 h-8 text-white" />,
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'Laporan & Analytics',
      desc: 'Dashboard analitik lengkap dengan laporan penjualan, profit, dan insights bisnis untuk pengambilan keputusan yang tepat.',
      icon: <BarChart4 className="w-8 h-8 text-white" />,
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Multi-User Access',
      desc: 'Sistem multi-user dengan role dan permission yang dapat disesuaikan untuk kasir, manager, dan owner.',
      icon: <Users2 className="w-8 h-8 text-white" />,
      color: 'from-yellow-500 to-orange-600'
    },
    {
      title: 'Mobile Ready',
      desc: 'Akses sistem dari mana saja dengan aplikasi mobile yang responsif dan sinkronisasi data real-time.',
      icon: <Smartphone className="w-8 h-8 text-white" />,
      color: 'from-red-500 to-pink-600'
    },
    {
      title: 'Keamanan Data',
      desc: 'Enkripsi data tingkat enterprise dengan backup otomatis dan recovery system untuk menjaga keamanan bisnis Anda.',
      icon: <ShieldCheck className="w-8 h-8 text-white" />,
      color: 'from-indigo-500 to-blue-600'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 overflow-hidden text-white py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <Receipt className="w-5 h-5 text-blue-400 mr-2" />
              <span className="text-white/90 text-sm font-medium">Point of Sale System</span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="block">ToPOS</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Smart POS
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
              Sistem Point of Sale yang cerdas dan mudah digunakan untuk bisnis modern. Kelola penjualan, inventori, dan laporan dalam satu platform terintegrasi.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#features"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-xl text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Lihat Fitur
              </a>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-xl text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Demo Gratis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-sans">
              Fitur Unggulan ToPOS
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solusi lengkap untuk mengelola bisnis retail dan F&B dengan teknologi terdepan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feat.color} rounded-xl flex items-center justify-center mb-6`}>
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feat.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-sans">
            Siap Meningkatkan Bisnis Anda?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dengan ribuan bisnis yang telah mempercayai ToPOS untuk mengelola operasional mereka
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Hubungi Sales
            </Link>
            <a
              href="#demo"
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Coba Demo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
