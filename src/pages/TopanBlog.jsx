import React from 'react';
import { ShieldCheck, MapPin, Zap, Clock, TrendingUp, HelpCircle, Truck, Car, Key, Smartphone, FileSpreadsheet } from 'lucide-react';

export default function TopanBlog() {
  const features = [
    {
      title: 'LACAK',
      subtitle: 'Posisi Kendaraan Real-time',
      desc: 'Pantau lokasi kendaraan secara real-time dengan akurasi tinggi menggunakan teknologi GPS terdepan.',
      icon: <MapPin className="w-8 h-8 text-green-600" />,
      bg: 'bg-green-100'
    },
    {
      title: 'MATIKAN',
      subtitle: 'Mesin dari Jarak Jauh',
      desc: 'Kontrol mesin kendaraan dari jarak jauh untuk keamanan maksimal dan pencegahan pencurian.',
      icon: <Zap className="w-8 h-8 text-emerald-600" />,
      bg: 'bg-emerald-100'
    },
    {
      title: 'HISTORI',
      subtitle: 'Riwayat Perjalanan',
      desc: 'Akses riwayat perjalanan lengkap dengan detail rute, waktu, dan analisis pola berkendara.',
      icon: <Clock className="w-8 h-8 text-teal-600" />,
      bg: 'bg-teal-100'
    }
  ];

  const steps = [
    {
      step: '1',
      title: 'Instalasi Device GPS',
      desc: 'Tim teknisi profesional kami akan memasang device GPS yang canggih dan tersembunyi pada kendaraan Anda. Proses instalasi cepat dan tidak merusak sistem kendaraan.'
    },
    {
      step: '2',
      title: 'Download Aplikasi TokiPantau',
      desc: 'Unduh aplikasi TokiPantau di smartphone Anda (tersedia untuk Android dan iOS). Interface yang user-friendly memudahkan Anda mengakses semua fitur.'
    },
    {
      step: '3',
      title: 'Mulai Monitoring',
      desc: 'Setelah aktivasi, Anda dapat langsung memantau kendaraan secara real-time, mengatur alert, dan mengakses berbagai fitur canggih lainnya.'
    }
  ];

  const leftBenefits = [
    {
      title: 'Keamanan Maksimal',
      desc: 'Lindungi kendaraan dari pencurian dengan sistem alarm dan remote engine cut-off'
    },
    {
      title: 'Efisiensi Operasional',
      desc: 'Optimalisasi rute dan monitoring konsumsi bahan bakar'
    },
    {
      title: 'Kontrol Penuh',
      desc: 'Pantau aktivitas driver dan kendaraan 24/7 dari mana saja'
    }
  ];

  const rightBenefits = [
    {
      title: 'Laporan Detail',
      desc: 'Dapatkan laporan komprehensif untuk analisis dan pengambilan keputusan'
    },
    {
      title: 'Hemat Biaya',
      desc: 'Kurangi biaya operasional hingga 25% dengan manajemen yang efektif'
    },
    {
      title: 'Support 24/7',
      desc: 'Tim support siap membantu Anda kapan saja'
    }
  ];

  const useCases = [
    {
      title: 'Perusahaan Logistik',
      desc: 'Kelola armada truck dan kendaraan pengiriman dengan efisien',
      icon: <Truck className="w-6 h-6 text-white" />
    },
    {
      title: 'Rental Mobil',
      desc: 'Pantau kendaraan rental dan pastikan keamanan aset',
      icon: <Car className="w-6 h-6 text-white" />
    },
    {
      title: 'Pemilik Pribadi',
      desc: 'Amankan kendaraan pribadi dan keluarga dari pencurian',
      icon: <Key className="w-6 h-6 text-white" />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-emerald-700 to-teal-800 text-white py-20 text-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shadow-lg text-white font-extrabold text-2xl">
              TP
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-sans">
            Revolusi Manajemen Kendaraan dengan <span className="text-yellow-400">TOPAN</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Pantau Semua Aktivitas Kendaraan Cukup Pakai Handphone
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#artikel"
              className="border-2 border-white text-white hover:bg-white hover:text-green-700 font-bold py-4 px-8 rounded-lg transition-all duration-300 inline-block text-sm"
            >
              Pelajari Fitur
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div id="artikel" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Image */}
        <div className="mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
              alt="Topan Vehicle Management System"
              className="w-full rounded-xl shadow-inner h-96 object-cover"
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="space-y-12">
          {/* Introduction */}
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 font-sans">
              Mengenal TOPAN: Solusi Cerdas untuk Manajemen Kendaraan
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 text-sm">
              Di era digital yang serba cepat ini, mengelola armada kendaraan menjadi tantangan tersendiri bagi perusahaan dan individu. <strong>TOPAN (TokiPantau)</strong> hadir sebagai solusi revolusioner yang memungkinkan Anda memantau dan mengelola seluruh aktivitas kendaraan hanya dengan menggunakan smartphone.
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
              <p className="text-blue-800 font-semibold text-sm">
                💡 <strong>Tahukah Anda?</strong> Dengan sistem manajemen kendaraan yang tepat, perusahaan dapat menghemat hingga 25% biaya operasional dan meningkatkan efisiensi hingga 40%.
              </p>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center font-sans">Fitur Unggulan TOPAN</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feat, index) => (
                <div key={index} className="text-center flex flex-col items-center">
                  <div className={`w-16 h-16 ${feat.bg} rounded-full flex items-center justify-center mb-4`}>
                    {feat.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{feat.title}</h3>
                  <p className="text-gray-600 mb-2 font-semibold text-xs">{feat.subtitle}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 font-sans">Bagaimana TOPAN Bekerja?</h2>
            <div className="space-y-8">
              {steps.map((st, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {st.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{st.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 font-sans">Manfaat Menggunakan TOPAN</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                {leftBenefits.map((ben, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <ShieldCheck className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{ben.title}</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">{ben.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-6">
                {rightBenefits.map((ben, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <ShieldCheck className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{ben.title}</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">{ben.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center font-sans">
              Siapa yang Membutuhkan TOPAN?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {useCases.map((use, index) => (
                <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4 text-white">
                    {use.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{use.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{use.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-center text-white shadow-xl">
            <h2 className="text-3xl font-bold mb-4 font-sans">Siap Mengamankan Kendaraan Anda?</h2>
            <p className="text-xl mb-8 text-blue-100 text-sm">
              Bergabunglah dengan ribuan pengguna yang telah merasakan keamanan dan kemudahan TOPAN
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6285771062740?text=Halo%20TokiToki,%20saya%20tertarik%20mencoba%20TOPAN%20untuk%20kendaraan%20saya"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-block text-sm"
              >
                Mulai Gratis 30 Hari
              </a>
              <Link
                to="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-700 font-bold py-4 px-8 rounded-lg transition-all duration-300 inline-block text-sm"
              >
                Hubungi Sales
              </Link>
            </div>
            <p className="text-xs text-blue-200 mt-4">
              * Tidak perlu kartu kredit • Setup gratis • Support 24/7
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
