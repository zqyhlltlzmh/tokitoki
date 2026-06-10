import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Building, Users, MapPin, Eye, Target, Award, Sparkles, User, Briefcase, HelpCircle, ArrowRight, PhoneCall } from 'lucide-react';

export default function About() {
  const profiles = [
    {
      title: 'Tahun Berdiri',
      value: '2025',
      icon: <Calendar className="w-12 h-12 text-green-600" />
    },
    {
      title: 'Bentuk',
      value: 'Startup Digital',
      icon: <Building className="w-12 h-12 text-green-600" />
    },
    {
      title: 'Tim',
      value: 'Profesional & Berdedikasi',
      icon: <Users className="w-12 h-12 text-green-600" />
    },
    {
      title: 'Berkantor di',
      value: 'Cileungsi, Bogor',
      icon: <MapPin className="w-12 h-12 text-green-600" />
    }
  ];

  const missions = [
    {
      icon: <Users className="w-6 h-6 text-white" />,
      text: 'Menghubungkan pelanggan dengan penyedia layanan berkualitas.'
    },
    {
      icon: <Award className="w-6 h-6 text-white" />,
      text: 'Memberikan pengalaman layanan yang mudah dan aman.'
    },
    {
      icon: <Target className="w-6 h-6 text-white" />,
      text: 'Mendukung pertumbuhan ekonomi lokal.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-white" />,
      text: 'Terus berinovasi dengan teknologi yang bermanfaat.'
    }
  ];

  const values = [
    {
      title: 'Terpercaya',
      desc: 'Layanan berkualitas dari mitra yang terverifikasi.',
      icon: <Award className="w-8 h-8 text-green-600" />
    },
    {
      title: 'Inklusif',
      desc: 'Untuk semua kalangan dan berbagai kebutuhan.',
      icon: <Users className="w-8 h-8 text-green-600" />
    },
    {
      title: 'Berkualitas',
      desc: 'Standar layanan tinggi untuk kepuasan pelanggan.',
      icon: <Sparkles className="w-8 h-8 text-green-600" />
    },
    {
      title: 'Inovatif',
      desc: 'Selalu berkembang dengan teknologi terbaik.',
      icon: <Target className="w-8 h-8 text-green-600" />
    }
  ];

  const audiences = [
    {
      title: 'Individu',
      desc: 'Untuk kebutuhan pribadi sehari-hari',
      icon: <User className="w-16 h-16 text-green-600" />
    },
    {
      title: 'Keluarga',
      desc: 'Untuk kebutuhan rumah tangga dan keluarga',
      icon: <Users className="w-16 h-16 text-green-600" />
    },
    {
      title: 'Bisnis & UMKM',
      desc: 'Untuk kebutuhan operasional bisnis',
      icon: <Briefcase className="w-16 h-16 text-green-600" />
    }
  ];

  const categories = [
    { name: 'Kebersihan', slug: 'rumah-tangga' },
    { name: 'Perbaikan AC', slug: 'elektronik' },
    { name: 'Rumah Tangga', slug: 'rumah-tangga' },
    { name: 'Lainnya', slug: 'lainnya' }
  ];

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
            {/* Left Column: Text Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Tentang TokiToki
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                TokiToki adalah platform layanan jasa online yang menghubungkan Anda dengan penyedia layanan profesional, cepat, terpercaya, dan mudah diakses kapan saja.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/product"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Pelajari Lebih Lanjut
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-green-600 text-green-600 font-bold rounded-xl hover:bg-green-50 transition-all duration-300"
                >
                  Hubungi Kami
                </Link>
              </div>
            </div>

            {/* Right Column: Illustration */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-green-400 to-teal-500 rounded-3xl opacity-20 blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80"
                  alt="Tentang TokiToki"
                  className="relative z-10 w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profil Startup TokiToki */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Profil Startup TokiToki
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dibangun dengan semangat inovasi dan kepedulian terhadap kebutuhan masyarakat, TokiToki hadir untuk memberikan pengalaman layanan jasa yang lebih mudah, aman, dan transparan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {profiles.map((profile, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition-all duration-300 text-center flex flex-col justify-center items-center"
              >
                <div className="mb-4">{profile.icon}</div>
                <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                  {profile.title}
                </h3>
                <p className="text-xl font-bold text-gray-900">{profile.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-16 lg:py-24 bg-gray-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 opacity-10">
          <div className="grid grid-cols-5 gap-2">
            {[...Array(15)].map((_, i) => (
              <div key={i} className="w-2 h-2 bg-green-500 rounded-full"></div>
            ))}
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
              <Eye className="w-4 h-4 mr-2" /> Visi & Misi Kami
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Mimpi Besar Kami</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Kami berkomitmen menjadi platform layanan jasa online terpercaya yang memberikan nilai terbaik bagi pelanggan dan mitra layanan.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Visi */}
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg border-2 border-gray-100 hover:border-green-500 hover:shadow-xl transition-all duration-300 flex flex-col items-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-12 h-12 text-green-600" />
              </div>
              <span className="inline-block px-4 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4">
                VISI KAMI
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Menjadi platform layanan jasa online terpercaya di Indonesia
              </h3>
              <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-teal-500 mb-4"></div>
              <p className="text-gray-600 text-center leading-relaxed">
                Kami ingin menjadi pilihan utama yang inklusif dan memberikan nilai terbaik bagi pelanggan dan mitra layanan di seluruh wilayah.
              </p>
            </div>

            {/* Misi */}
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg border-2 border-gray-100 hover:border-teal-500 hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="flex items-center justify-center mb-8">
                <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center">
                  <Target className="w-12 h-12 text-teal-600" />
                </div>
              </div>
              <div className="text-center mb-6">
                <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 text-sm font-semibold rounded-full">
                  MISI KAMI
                </span>
              </div>
              <ul className="space-y-4 flex-grow">
                {missions.map((mission, index) => (
                  <li
                    key={index}
                    className="flex items-start p-4 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors duration-200"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mr-4">
                      {mission.icon}
                    </div>
                    <p className="text-gray-700 leading-relaxed pt-2 text-sm">{mission.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Values */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-green-500"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {val.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{val.title}</h4>
                <p className="text-sm text-gray-600">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Untuk Siapa TokiToki */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Untuk Siapa TokiToki?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kami melayani berbagai kebutuhan layanan untuk individu, keluarga, dan bisnis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {audiences.map((aud, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-green-500 text-center flex flex-col items-center"
              >
                <div className="mb-6">{aud.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{aud.title}</h3>
                <p className="text-gray-600 leading-relaxed">{aud.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mitra Layanan Kami */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Mitra Layanan Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kami bekerja sama dengan ribuan mitra profesional di berbagai kategori layanan
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {categories.map((cat, index) => (
              <Link
                key={index}
                to="/product"
                className="bg-gray-50 border-2 border-gray-200 rounded-xl p-6 text-center hover:border-green-500 hover:bg-green-50 transition-all duration-300 group"
              >
                <p className="text-gray-900 font-semibold group-hover:text-green-600 transition-colors">
                  {cat.name}
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/product"
              className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors"
            >
              Lihat Semua Kategori <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-green-600 via-teal-600 to-emerald-600 relative overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-col lg:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">
                <HelpCircle className="w-12 h-12 text-white" />
              </div>
            </div>

            <div className="text-center lg:text-left flex-1">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                Tertarik bekerja sama atau ingin tahu lebih banyak?
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto lg:mx-0">
                Kami siap membantu kebutuhan layanan Anda atau menjadikan Anda mitra layanan terbaik kami.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 font-bold rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                <PhoneCall className="w-5 h-5 mr-2" /> Hubungi Kami
              </Link>
              <Link
                to="/product"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                Pelajari Layanan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
