import React from 'react';
import { Link } from 'react-router-dom';
import { Brush, HeartPulse, Laptop, GraduationCap, ArrowRight, ShieldCheck, HandCoins, HeartHandshake, PhoneCall } from 'lucide-react';

export default function JasaLayanan() {
  const popularServices = [
    {
      title: 'Rumah Tangga',
      desc: 'Cleaning service, perbaikan rumah, tukang, dan perawatan hunian.',
      badge: 'Populer',
      badgeColor: 'bg-blue-500',
      icon: <Brush className="w-16 h-16 text-white" />,
      color: 'from-blue-400 to-blue-600',
      features: ['Cleaning Service', 'Perbaikan & Renovasi', 'Tukang Listrik & AC']
    },
    {
      title: 'Kecantikan & Kesehatan',
      desc: 'Salon, spa, massage, dan layanan kesehatan di rumah.',
      badge: 'Trending',
      badgeColor: 'bg-pink-500',
      icon: <HeartPulse className="w-16 h-16 text-white" />,
      color: 'from-pink-400 to-rose-600',
      features: ['Salon & Spa', 'Massage Therapy', 'Home Care']
    },
    {
      title: 'Teknologi & IT',
      desc: 'Service komputer, website, aplikasi, dan konsultasi IT.',
      badge: 'Profesional',
      badgeColor: 'bg-green-500',
      icon: <Laptop className="w-16 h-16 text-white" />,
      color: 'from-green-400 to-teal-600',
      features: ['Service Komputer', 'Web Development', 'IT Consultant']
    },
    {
      title: 'Pendidikan & Kursus',
      desc: 'Les privat, kursus online, dan pelatihan profesional.',
      badge: 'Berkualitas',
      badgeColor: 'bg-orange-500',
      icon: <GraduationCap className="w-16 h-16 text-white" />,
      color: 'from-orange-400 to-red-600',
      features: ['Les Privat', 'Kursus Online', 'Pelatihan Skill']
    }
  ];

  const steps = [
    {
      step: '1',
      title: 'Pilih Layanan',
      desc: 'Browse kategori layanan dan pilih yang sesuai kebutuhan Anda. Filter berdasarkan lokasi, harga, dan rating.',
      color: 'from-purple-500 to-pink-600'
    },
    {
      step: '2',
      title: 'Booking & Bayar',
      desc: 'Pilih jadwal yang tersedia, konfirmasi detail layanan, dan lakukan pembayaran dengan aman melalui platform.',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      step: '3',
      title: 'Nikmati Layanan',
      desc: 'Penyedia layanan akan datang sesuai jadwal. Berikan rating dan review setelah layanan selesai.',
      color: 'from-green-500 to-teal-600'
    }
  ];

  const partnerBenefits = [
    {
      title: 'Penghasilan Tambahan',
      desc: 'Dapatkan order konsisten dan tingkatkan penghasilan dengan komisi yang kompetitif.',
      icon: <HandCoins className="w-6 h-6 text-purple-600" />,
      bg: 'bg-purple-100'
    },
    {
      title: 'Verifikasi & Training',
      desc: 'Proses verifikasi yang ketat dan training gratis untuk meningkatkan kualitas layanan.',
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
      bg: 'bg-blue-100'
    },
    {
      title: 'Support 24/7',
      desc: 'Tim support yang siap membantu mitra dalam menjalankan bisnis di platform.',
      icon: <HeartHandshake className="w-6 h-6 text-green-600" />,
      bg: 'bg-green-100'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-600 to-indigo-800 overflow-hidden text-white py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-purple-400 mr-2 animate-ping"></span>
              <span className="text-white/90 text-sm font-medium">Service Platform</span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="block">Jasa Layanan</span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                TokiToki
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
              Platform marketplace jasa terpercaya yang menghubungkan Anda dengan ribuan penyedia layanan profesional. Temukan solusi untuk setiap kebutuhan Anda.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#services"
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Jelajahi Layanan
              </a>
              <a
                href="#partner"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-xl text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Jadi Mitra
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Categories Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-sans">
              Kategori Layanan Populer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Temukan berbagai layanan profesional untuk memenuhi kebutuhan pribadi dan bisnis Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularServices.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full"
              >
                <div className="relative overflow-hidden">
                  <div className={`w-full h-48 bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                    {service.icon}
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/95 text-gray-950 px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                      {service.badge}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed flex-grow">{service.desc}</p>
                  <ul className="text-xs text-gray-700 space-y-2 mb-6">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/product"
                    className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 text-center text-sm"
                  >
                    Lihat Layanan
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-sans">
              Cara Kerja Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Proses sederhana untuk mendapatkan layanan berkualitas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((st, index) => (
              <div key={index} className="text-center">
                <div className={`w-20 h-20 bg-gradient-to-br ${st.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <span className="text-2xl font-bold text-white">{st.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{st.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Section */}
      <section id="partner" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 border-t border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-sans">
                Bergabung Sebagai Mitra
              </h2>
              <p className="text-lg text-gray-600 mb-8 font-light">
                Kembangkan bisnis Anda dengan bergabung dalam ekosistem TokiToki. Dapatkan akses ke ribuan pelanggan potensial di kota Anda.
              </p>

              <div className="space-y-6 mb-8">
                {partnerBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-12 h-12 ${benefit.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <a
                  href="https://wa.me/6285771062740?text=Halo%20TokiToki,%20saya%20ingin%20mendaftar%20sebagai%20*Mitra%20Layanan*%0A%0ANama:%0ALayanan%20yang%20ditawarkan:%0APengalaman:%0ANo.%20Telepon:%0AAlamat:%0ACatatan%20Tambahan:"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl gap-2"
                >
                  <PhoneCall className="w-5 h-5" /> Daftar Sebagai Mitra
                </a>
              </div>
            </div>

            {/* Right Stats Card */}
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-8 rounded-2xl border border-purple-200">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <ShieldCheck className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-sans">Bergabung dengan 5000+ Mitra</h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Ribuan profesional telah mempercayai TokiToki sebagai platform utama untuk mengembangkan bisnis lokal mereka.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-purple-600">5000+</div>
                    <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Mitra Aktif</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-600">50K+</div>
                    <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider font-sans">Order Selesai</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-pink-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-sans">
            Mulai Gunakan Jasa Layanan TokiToki
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Temukan solusi untuk setiap kebutuhan Anda dengan layanan profesional terpercaya
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/product"
              className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Jelajahi Layanan
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
