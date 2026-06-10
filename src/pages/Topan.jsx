import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Users, Network, BrainCircuit, ListTodo, ShieldCheck, Zap, Heart, CheckCircle2, TrendingUp, HelpCircle } from 'lucide-react';

export default function Topan() {
  const modules = [
    {
      title: 'Financial Management',
      desc: 'Kelola keuangan perusahaan dengan modul akuntansi lengkap, cash flow tracking, dan pelaporan keuangan real-time.',
      icon: <BarChart3 className="w-8 h-8 text-white" />,
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'HR & Payroll',
      desc: 'Sistem manajemen SDM terintegrasi dengan absensi digital, payroll otomatis, dan performance management.',
      icon: <Users className="w-8 h-8 text-white" />,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Supply Chain',
      desc: 'Manajemen procurement, inventory, dan distribusi dengan tracking real-time dan optimasi supply chain.',
      icon: <Network className="w-8 h-8 text-white" />,
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Business Intelligence',
      desc: 'Dashboard analitik canggih dengan AI insights untuk pengambilan keputusan strategis berbasis data.',
      icon: <BrainCircuit className="w-8 h-8 text-white" />,
      color: 'from-yellow-500 to-orange-600'
    },
    {
      title: 'Project Management',
      desc: 'Kelola proyek dengan timeline, resource allocation, dan collaboration tools untuk meningkatkan produktivitas tim.',
      icon: <ListTodo className="w-8 h-8 text-white" />,
      color: 'from-red-500 to-pink-600'
    },
    {
      title: 'Security & Compliance',
      desc: 'Keamanan enterprise-grade dengan compliance management dan audit trail untuk memenuhi standar industri.',
      icon: <ShieldCheck className="w-8 h-8 text-white" />,
      color: 'from-indigo-500 to-blue-600'
    }
  ];

  const benefits = [
    {
      title: 'Implementasi Cepat',
      desc: 'Setup dan konfigurasi dalam hitungan hari, bukan bulan. Tim expert kami memastikan transisi yang smooth.',
      icon: <Zap className="w-6 h-6 text-green-600" />,
      bg: 'bg-green-100'
    },
    {
      title: 'User Experience Terbaik',
      desc: 'Interface intuitif yang mudah dipelajari dengan user adoption rate 95% dalam minggu pertama.',
      icon: <Heart className="w-6 h-6 text-blue-600" />,
      bg: 'bg-blue-100'
    },
    {
      title: 'ROI Terukur',
      desc: 'Rata-rata peningkatan efisiensi 40% dan pengurangan biaya operasional 25% dalam 6 bulan pertama.',
      icon: <TrendingUp className="w-6 h-6 text-purple-600" />,
      bg: 'bg-purple-100'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-green-600 via-teal-600 to-emerald-800 overflow-hidden text-white py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <Zap className="w-5 h-5 text-green-400 mr-2" />
              <span className="text-white/90 text-sm font-medium">Business Management System</span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="block">Topan</span>
              <span className="block bg-gradient-to-r from-green-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                Business Suite
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
              Platform manajemen bisnis yang komprehensif untuk mengoptimalkan operasional, keuangan, dan pertumbuhan perusahaan Anda dalam satu ekosistem terintegrasi.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#features"
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 rounded-xl text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Jelajahi Fitur
              </a>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-xl text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Konsultasi Gratis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-sans">
              Modul Lengkap Topan Business Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solusi terintegrasi untuk semua aspek bisnis modern dengan teknologi cloud terdepan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((mod, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${mod.color} rounded-xl flex items-center justify-center mb-6`}>
                  {mod.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{mod.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">{mod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-sans">
              Mengapa Memilih Topan?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
              Keunggulan yang membuat Topan menjadi pilihan utama perusahaan modern
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${benefit.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-green-100 to-teal-100 p-8 rounded-2xl shadow-md border border-green-200">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <ShieldCheck className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-sans">Trusted by 500+ Companies</h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Dari startup hingga enterprise, Topan telah membantu berbagai industri mencapai transformasi digital yang sukses.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-green-600">99.9%</div>
                    <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Uptime</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600">24/7</div>
                    <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-teal-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-sans">
            Transformasi Digital Dimulai Dari Sini
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dengan perusahaan-perusahaan terdepan yang telah merasakan manfaat Topan Business Suite
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-green-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Konsultasi Gratis
            </Link>
            <a
              href="#demo"
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Request Demo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
