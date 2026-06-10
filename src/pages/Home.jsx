import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle, ShieldCheck, Zap, Heart, Award, ArrowRight, UserCheck } from 'lucide-react';

export default function Home() {
  const homeServices = [
    {
      title: 'Bersih-Bersih',
      desc: 'Layanan kebersihan rumah, kantor, dan apartemen dengan tenaga profesional.',
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      slug: 'rumah-tangga'
    },
    {
      title: 'Perbaikan AC',
      desc: 'Perbaikan, pemasangan, dan servis AC untuk semua merek dengan teknisi ahli.',
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      slug: 'elektronik'
    },
    {
      title: 'Layanan Rumah Tangga',
      desc: 'Membantu pekerjaan rumah tangga seperti memasak, mencuci, dan mengurus anak.',
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      slug: 'rumah-tangga'
    },
    {
      title: 'Lainnya',
      desc: 'Masih banyak layanan lainnya seperti laundry, pindahan, dan lain-lain.',
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
        </svg>
      ),
      slug: 'lainnya'
    }
  ];

  const benefits = [
    {
      title: 'Terpercaya',
      desc: 'Penyedia layanan terverifikasi dan berpengalaman untuk kebutuhan Anda.',
      icon: <ShieldCheck className="w-12 h-12" />
    },
    {
      title: 'Cepat & Praktis',
      desc: 'Pesan layanan dengan mudah kapan saja dan di mana saja melalui platform kami.',
      icon: <Zap className="w-12 h-12" />
    },
    {
      title: 'Kualitas Terjamin',
      desc: 'Kami memberikan standar kualitas terbaik di setiap layanan.',
      icon: <Award className="w-12 h-12" />
    },
    {
      title: 'Harga Transparan',
      desc: 'Informasi harga jelas tanpa biaya tersembunyi.',
      icon: <CheckCircle className="w-12 h-12" />
    }
  ];

  const needsCards = [
    {
      badge: 'Untuk Pengusaha',
      title: 'Butuh layanan cepat untuk bisnis Anda?',
      desc: 'Kami membantu pengusaha menemukan mitra terpercaya untuk menghemat waktu dan meningkatkan produktivitas.',
      icon: (
        <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      features: [
        'Mitra terpercaya & berkualitas',
        'Proses cepat & efisien',
        'Dukungan pelanggan responsif'
      ]
    },
    {
      badge: 'Untuk Rumah Tangga',
      title: 'Butuh solusi praktis sehari-hari?',
      desc: 'Kami hadir untuk membantu kebutuhan rumah tangga Anda dengan layanan yang mudah dan terjangkau.',
      icon: (
        <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      features: [
        'Booking mudah & cepat',
        'Harga transparan',
        'Layanan aman & terpercaya'
      ]
    },
    {
      badge: 'Untuk Karyawan',
      title: 'Butuh layanan fleksibel kapan pun Anda butuh?',
      desc: 'Kami menyediakan layanan yang fleksibel dengan dukungan 24/7 untuk memenuhi kebutuhan Anda.',
      icon: (
        <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      features: [
        'Layanan 24/7',
        'Solusi praktis & hemat waktu',
        'Dukungan kapan saja'
      ]
    }
  ];

  const bottomFeatures = [
    {
      title: 'Mitra Terverifikasi',
      desc: 'Kami bekerja sama dengan mitra terbaik dan terpercaya.',
      icon: <UserCheck className="w-8 h-8 text-green-600" />
    },
    {
      title: 'Proses Cepat & Mudah',
      desc: 'Booking dan pembayaran mudah dalam hitungan menit.',
      icon: <Zap className="w-8 h-8 text-green-600" />
    },
    {
      title: 'Harga Transparan',
      desc: 'Tidak ada biaya tersembunyi, semua jelas sejak awal.',
      icon: <CheckCircle className="w-8 h-8 text-green-600" />
    },
    {
      title: 'Dukungan 24/7',
      desc: 'Tim kami siap membantu kapan pun Anda butuh.',
      icon: <Heart className="w-8 h-8 text-green-600" />
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50 overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Layanan Jasa Online Andalan Anda,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">
                  Hanya di TokiToki
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                TokiToki adalah platform layanan jasa online yang menghubungkan Anda dengan penyedia layanan profesional, cepat, terpercaya, dan terjangkau untuk setiap kebutuhan Anda kapan saja.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/product"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Jelajahi Layanan
                </Link>
              </div>
            </div>

            {/* Right Column: Illustration */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-green-400 to-teal-500 rounded-3xl opacity-20 blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
                  alt="TokiToki Services"
                  className="relative z-10 w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layanan Kami Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Layanan Kami</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Berbagai layanan untuk memenuhi kebutuhan Anda sehari-hari
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeServices.map((service, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition-all duration-300 group flex flex-col h-full"
              >
                <div className="mb-4 flex justify-center">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center group-hover:text-green-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 text-center leading-relaxed flex-grow">
                  {service.desc}
                </p>
                <div className="text-center mt-auto">
                  <Link
                    to="/jasa-layanan"
                    className="inline-flex items-center text-green-600 font-semibold text-sm hover:underline"
                  >
                    Lihat Detail <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mengapa Memilih TokiToki */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Mengapa Memilih TokiToki?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Berbagai layanan untuk memenuhi kebutuhan Anda sehari-hari
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 rounded-2xl mb-6 text-green-600 shadow-inner">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tentang TokiToki */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Image */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -bottom-6 -left-6 w-full h-full border-4 border-green-500 rounded-3xl opacity-20"></div>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Tentang TokiToki"
                  className="relative z-10 w-full h-96 object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>

            {/* Right Column: Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">Tentang TokiToki</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                TokiToki adalah platform marketplace jasa lokal yang menghubungkan Anda dengan penyedia layanan profesional terpercaya. Kami hadir untuk memudahkan hidup Anda dengan menyediakan berbagai layanan berkualitas dalam satu platform.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Kami berkomitmen menjadi platform terpercaya bagi pelanggan dan mitra layanan. Kami percaya bahwa setiap keahlian punya nilai, dan setiap kebutuhan pasti ada solusinya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Apa Yang Mereka Butuhkan */}
      <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Apa yang Mereka Butuhkan?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kami memahami kebutuhan Anda dan siap memberikan solusi terbaik.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {needsCards.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border-2 border-gray-200 hover:border-green-500 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-600 mb-6">
                  {card.icon}
                </div>
                <span className="inline-block px-4 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4 self-start">
                  {card.badge}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{card.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">{card.desc}</p>
                <ul className="space-y-3 mb-6">
                  {card.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {bottomFeatures.map((feat, index) => (
              <div
                key={index}
                className="flex items-start p-6 bg-gray-50 rounded-xl hover:bg-green-50 transition-all duration-300"
              >
                <div className="mr-4 flex-shrink-0">{feat.icon}</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">{feat.title}</h4>
                  <p className="text-sm text-gray-600">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Final CTA */}
          <div className="text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-12 border-2 border-gray-200 shadow-inner">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
              <Sparkles className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Temukan solusi yang tepat untuk Anda sekarang!
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Bergabung dengan ribuan pengguna yang sudah merasakan manfaatnya.
            </p>
            <Link
              to="/product"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Mulai Sekarang <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
