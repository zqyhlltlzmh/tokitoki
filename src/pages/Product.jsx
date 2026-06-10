import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, RotateCcw, Shield, Clock, BadgeDollarSign, HeartHandshake, Lock, Star, ChevronRight, MessageSquareCode, ArrowUpRight } from 'lucide-react';

export default function Product() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');

  const categories = [
    {
      title: 'Lokasi Terdekat',
      desc: 'Temukan layanan dan tempat terdekat dengan mudah dan cepat.',
      badge: 'Populer',
      badgeColor: 'bg-green-500',
      img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80',
      features: ['Pencarian Instan', 'Rekomendasi Terbaik', 'Akses 24/7'],
      categoryType: 'Rumah Tangga',
      slug: 'jasa-layanan'
    },
    {
      title: 'Rumah Tangga',
      desc: 'Solusi lengkap untuk kebutuhan rumah tangga dan perawatan hunian.',
      badge: 'Terpercaya',
      badgeColor: 'bg-teal-500',
      img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&q=80',
      features: ['Perawatan Hunian', 'Produk Berkualitas', 'Layanan Cepat'],
      categoryType: 'Rumah Tangga',
      slug: 'jasa-layanan'
    },
    {
      title: 'Elektronik',
      desc: 'Produk dan layanan elektronik terbaru dan terpercaya untuk kehidupan modern.',
      badge: 'Terbaru',
      badgeColor: 'bg-emerald-500',
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
      features: ['Gadget Terbaru', 'Garansi Resmi', 'Harga Kompetitif'],
      categoryType: 'Elektronik',
      slug: 'jasa-layanan'
    },
    {
      title: 'Kendaraan',
      desc: 'Layanan perawatan, rental, dan informasi kendaraan untuk mobilitas Anda.',
      badge: 'Profesional',
      badgeColor: 'bg-green-600',
      img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80',
      features: ['Perawatan Mobil', 'Rental Kendaraan', 'Tips Berkendara'],
      categoryType: 'Kendaraan',
      slug: 'topan-blog'
    },
    {
      title: 'Kesehatan',
      desc: 'Informasi dan layanan kesehatan terpercaya untuk keluarga Anda.',
      badge: 'Penting',
      badgeColor: 'bg-teal-600',
      img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=80',
      features: ['Konsultasi Dokter', 'Obat & Vitamin', 'Tips Sehat'],
      categoryType: 'Kesehatan',
      slug: 'jasa-layanan'
    },
    {
      title: 'Pendidikan',
      desc: 'Platform pembelajaran dan pengembangan skill untuk masa depan cerah.',
      badge: 'Berkualitas',
      badgeColor: 'bg-emerald-600',
      img: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=500&q=80',
      features: ['Kursus Online', 'Sertifikasi', 'Mentor Ahli'],
      categoryType: 'Pendidikan',
      slug: 'jasa-layanan'
    },
    {
      title: 'Bisnis & IT',
      desc: 'Solusi bisnis dan teknologi informasi untuk pertumbuhan perusahaan Anda.',
      badge: 'Inovatif',
      badgeColor: 'bg-green-500',
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80',
      features: ['Konsultasi Bisnis', 'Pengembangan IT', 'Digital Marketing'],
      categoryType: 'Bisnis & IT',
      slug: 'topan'
    },
    {
      title: 'Lainnya',
      desc: 'Berbagai layanan tambahan untuk memenuhi kebutuhan spesifik Anda.',
      badge: 'Fleksibel',
      badgeColor: 'bg-teal-500',
      img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&q=80',
      features: ['Layanan Khusus', 'Konsultasi Umum', 'Support 24/7'],
      categoryType: 'Lainnya',
      slug: 'jasa-layanan'
    }
  ];

  const orderSteps = [
    {
      step: '1',
      title: 'Pilih Layanan',
      desc: 'Jelajahi dan pilih layanan yang sesuai dengan kebutuhan Anda.',
      color: 'bg-gradient-to-r from-green-500 to-teal-500'
    },
    {
      step: '2',
      title: 'Isi Detail Pesanan',
      desc: 'Masukkan informasi lengkap tentang layanan yang Anda butuhkan.',
      color: 'bg-gradient-to-r from-teal-500 to-emerald-500'
    },
    {
      step: '3',
      title: 'Konfirmasi & Pembayaran',
      desc: 'Tinjau pesanan dan lakukan pembayaran dengan metode yang tersedia.',
      color: 'bg-gradient-to-r from-emerald-500 to-green-600'
    },
    {
      step: '4',
      title: 'Layanan Diproses',
      desc: 'Mitra profesional kami akan segera memproses pesanan Anda.',
      color: 'bg-gradient-to-r from-green-400 to-teal-500'
    },
    {
      step: '5',
      title: 'Selesai & Beri Penilaian',
      desc: 'Layanan selesai dan Anda dapat memberikan rating serta ulasan.',
      color: 'bg-gradient-to-r from-teal-400 to-green-500'
    }
  ];

  const benefits = [
    {
      title: 'Kualitas Terjamin',
      desc: 'Semua mitra telah melalui proses seleksi ketat untuk memastikan kualitas layanan terbaik.',
      icon: <Shield className="w-8 h-8 text-white" />
    },
    {
      title: 'Layanan Cepat',
      desc: 'Respon cepat dan penyelesaian layanan yang efisien untuk kepuasan pelanggan.',
      icon: <Clock className="w-8 h-8 text-white" />
    },
    {
      title: 'Harga Transparan',
      desc: 'Tidak ada biaya tersembunyi, semua harga jelas dan kompetitif di pasaran.',
      icon: <BadgeDollarSign className="w-8 h-8 text-white" />
    },
    {
      title: 'Support 24/7',
      desc: 'Tim customer service siap membantu Anda kapan saja, dimana saja.',
      icon: <HeartHandshake className="w-8 h-8 text-white" />
    },
    {
      title: 'Aman & Terpercaya',
      desc: 'Sistem keamanan berlapis dan perlindungan data untuk menjaga privasi Anda.',
      icon: <Lock className="w-8 h-8 text-white" />
    },
    {
      title: 'Kepuasan Pelanggan',
      desc: 'Komitmen kami adalah kepuasan pelanggan dengan rating tinggi dari pengguna.',
      icon: <Star className="w-8 h-8 text-white" />
    }
  ];

  // Reset function
  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('Semua Kategori');
  };

  // Filtering Logic
  const filteredCategories = categories.filter((cat) => {
    const matchesSearch = cat.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cat.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua Kategori' || cat.categoryType === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50 overflow-hidden py-16 lg:py-24">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Daftar Layanan <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">TokiToki</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Solusi jasa online untuk kebutuhan Anda sehari-hari. Temukan berbagai layanan profesional dan terpercaya yang siap membantu Anda kapan saja.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="https://wa.me/6285771062740?text=Halo%20TokiToki,%20saya%20ingin%20memesan%20layanan%0A%0ANama:%0AAlamat:%0ALayanan%20yang%20dibutuhkan:%0ATanggal%20%26%20Waktu:%0ACatatan%20Tambahan:"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Pesan Layanan Sekarang
                </a>
                <a
                  href="#cara-kerja"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-green-600 text-green-600 font-bold rounded-xl hover:bg-green-50 transition-all duration-300"
                >
                  Pelajari Cara Kerja
                </a>
              </div>
            </div>

            {/* Right Column */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-green-400 to-teal-500 rounded-3xl opacity-20 blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80"
                  alt="TokiToki Products"
                  className="relative z-10 w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="bg-white py-8 border-b border-gray-200 sticky top-[72px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            {/* Search Box */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Cari Layanan</label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari layanan (contoh: bersih, AC, laundry, IT)"
                  className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm outline-none"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm outline-none bg-white"
              >
                <option value="Semua Kategori">Semua Kategori</option>
                <option value="Rumah Tangga">Rumah Tangga</option>
                <option value="Elektronik">Elektronik</option>
                <option value="Kendaraan">Kendaraan</option>
                <option value="Kesehatan">Kesehatan</option>
                <option value="Pendidikan">Pendidikan</option>
                <option value="Bisnis & IT">Bisnis & IT</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            {/* Reset Button */}
            <div>
              <button
                onClick={handleReset}
                className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Reset Filter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Kategori Layanan Jasa */}
      <section id="layanan" className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Kategori Layanan Jasa
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Pilih kategori layanan yang sesuai dengan kebutuhan Anda dari berbagai pilihan yang tersedia.
            </p>
          </div>

          {filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredCategories.map((cat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-green-500 overflow-hidden group flex flex-col h-full"
                >
                  {/* Category Image */}
                  <div className="relative overflow-hidden h-48 flex-shrink-0">
                    <img
                      src={cat.img}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <span className={`${cat.badgeColor} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                        {cat.badge}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed flex-grow">
                      {cat.desc}
                    </p>

                    <ul className="text-sm text-gray-700 space-y-2 mb-6">
                      {cat.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center text-xs text-gray-500">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/${cat.slug}`}
                      className="inline-flex items-center justify-center w-full px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg text-sm gap-2"
                    >
                      Lihat Detail <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border-2 border-dashed border-gray-300">
              <p className="text-gray-500 text-lg mb-4">Layanan tidak ditemukan</p>
              <button
                onClick={handleReset}
                className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
              >
                Tampilkan Semua
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Alur Pemesanan */}
      <section id="cara-kerja" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Alur Pemesanan Layanan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Mudah, cepat, dan praktis dalam beberapa langkah sederhana.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {orderSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition-all duration-300 h-full flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-lg shadow-lg mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">{step.title}</h3>
                  <p className="text-gray-600 text-xs text-center leading-relaxed">{step.desc}</p>
                </div>
                {index < orderSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ChevronRight className="w-6 h-6 text-green-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mengapa Memilih TokiToki */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-green-600 via-teal-600 to-emerald-600 relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/15 rounded-full opacity-25 animate-bounce"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">Mengapa Memilih TokiToki?</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Kami berkomitmen memberikan layanan terbaik dengan standar kualitas tinggi untuk kepuasan Anda.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white/20 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/30 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-white/30 rounded-xl flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-white/90 leading-relaxed text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">
            Siap Memulai dengan TokiToki?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dengan ribuan pengguna yang telah merasakan kemudahan dan kualitas layanan kami. Mulai sekarang dan rasakan perbedaannya!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/6285771062740?text=Halo%20TokiToki"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Mulai Sekarang
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
