import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Share2, MessageSquare, Plus, Minus, User, Briefcase, ExternalLink, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const contactInfo = [
    {
      title: 'Telepon',
      value: '0812-3456-7890',
      subtext: 'Senin - Jumat, 09:00 - 17:00',
      icon: <Phone className="w-10 h-10 text-green-600" />
    },
    {
      title: 'Email',
      value: 'halo@tokitoki.id',
      subtext: 'Respons dalam 24 jam',
      icon: <Mail className="w-10 h-10 text-green-600" />
    },
    {
      title: 'Alamat',
      value: 'Jl. Raya Cileungsi',
      subtext: 'Cileungsi, Bogor 16820',
      icon: <MapPin className="w-10 h-10 text-green-600" />
    },
    {
      title: 'Jam Operasional',
      value: '09.00 - 17.00 WIB',
      subtext: '(Senin Hari Libur)',
      icon: <Clock className="w-10 h-10 text-green-600" />
    },
    {
      title: 'Sosial Media',
      value: '@TokiToki',
      subtext: 'Ikuti kami',
      icon: <Share2 className="w-10 h-10 text-green-600" />
    }
  ];

  const faqs = [
    {
      question: 'Berapa lama respon pesan dari TokiToki?',
      answer: 'Tim customer service kami akan merespons pesan Anda dalam waktu maksimal 24 jam pada hari kerja. Untuk pertanyaan mendesak, Anda dapat menghubungi kami melalui telepon di 0812-3456-7890.'
    },
    {
      question: 'Bagaimana cara memesan layanan di TokiToki?',
      answer: 'Anda dapat memesan layanan melalui website kami dengan memilih layanan yang diinginkan, mengisi detail pesanan, melakukan pembayaran, dan menunggu konfirmasi. Proses pemesanan sangat mudah dan cepat.'
    },
    {
      question: 'Bagaimana cara menjadi mitra layanan TokiToki?',
      answer: 'Untuk menjadi mitra layanan TokiToki, Anda dapat mendaftar melalui halaman "Daftar Jadi Mitra" di website kami. Tim kami akan menghubungi Anda untuk proses verifikasi dan onboarding.'
    },
    {
      question: 'Apakah layanan TokiToki tersedia di seluruh Indonesia?',
      answer: 'Saat ini TokiToki melayani wilayah Jakarta dan sekitarnya. Kami terus berkembang dan berencana untuk memperluas jangkauan layanan ke kota-kota besar lainnya di Indonesia.'
    },
    {
      question: 'Apakah pembayaran di TokiToki aman?',
      answer: 'Ya, sangat aman. Kami menggunakan sistem pembayaran yang terenkripsi dan bekerja sama dengan payment gateway terpercaya untuk menjamin keamanan transaksi Anda.'
    },
    {
      question: 'Bagaimana jika saya tidak puas dengan layanan yang diberikan?',
      answer: 'Kepuasan pelanggan adalah prioritas kami. Jika Anda tidak puas dengan layanan yang diberikan, silakan hubungi customer service kami dan kami akan membantu menyelesaikan masalah Anda dengan cepat.'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50 overflow-hidden py-16 lg:py-24">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Hubungi TokiToki <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">
                  Kami Siap Membantu Anda
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Punya pertanyaan, butuh informasi, atau ingin bekerja sama? Tim TokiToki siap memberikan solusi layanan jasa online yang cepat, terpercaya, dan mudah.
              </p>
            </div>

            {/* Right Column */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-green-400 to-teal-500 rounded-3xl opacity-20 blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=600&q=80"
                  alt="Hubungi TokiToki"
                  className="relative z-10 w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Informasi Kontak */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Informasi Kontak Kami</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Berbagai cara untuk berhubungan dengan TokiToki
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center"
              >
                <div className="mb-4">{info.icon}</div>
                <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                  {info.title}
                </h3>
                <p className="text-base font-bold text-gray-900 mb-1">{info.value}</p>
                <p className="text-xs text-gray-600">{info.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: Contact Form */}
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan Kepada Kami</h3>
                <p className="text-gray-600 mb-8 text-sm">
                  Isi formulir di bawah ini dan kami akan segera menghubungi Anda.
                </p>

                {formSubmitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl text-sm font-medium">
                    Terima kasih! Pesan Anda telah berhasil dikirim. Tim kami akan menghubungi Anda segera.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Masukkan nama lengkap Anda"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Masukkan email Anda"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subjek
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-sm bg-white"
                    >
                      <option value="">Pilih atau tulis subjek pesan Anda</option>
                      <option value="layanan">Pertanyaan Layanan</option>
                      <option value="mitra">Menjadi Mitra</option>
                      <option value="keluhan">Keluhan</option>
                      <option value="lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Pesan
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tulis pesan Anda di sini..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none text-sm resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 text-sm"
                  >
                    Kirim Pesan
                  </button>
                </form>
              </div>
            </div>

            {/* Right: Map */}
            <div className="flex flex-col">
              <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-gray-200 h-full flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Lokasi Kami</h3>
                <p className="text-gray-600 mb-6 text-sm">
                  Kunjungi kantor TokiToki atau temukan lokasi langsung
                </p>

                {/* Map Iframe */}
                <div className="relative bg-gray-100 rounded-xl overflow-hidden flex-grow min-h-[300px] mb-6 shadow-inner">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56347862248!2d106.93230744863283!3d-6.394090799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e699c6788b8b935%3A0x401e8f1fc28cc20!2sCileungsi%2C%20Bogor%20Regency%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="TokiToki Location Map"
                    className="rounded-xl"
                  ></iframe>
                </div>

                <a
                  href="https://www.google.com/maps/place/Cileungsi,+Bogor+Regency,+West+Java/@-6.394091,106.9323074,12z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-green-600 text-green-600 font-semibold rounded-xl hover:bg-green-50 transition-all duration-300 text-sm gap-2"
                >
                  Buka di Google Maps <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 font-sans">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Temukan jawaban atas pertanyaan umum tentang TokiToki
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-green-500 transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none group"
                >
                  <span className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                    {faq.question}
                  </span>
                  {activeFaq === index ? (
                    <Minus className="w-5 h-5 text-green-600 transition-transform duration-300" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-500 transition-transform duration-300" />
                  )}
                </button>
                <div
                  className={`px-6 pb-5 transition-all duration-300 ${
                    activeFaq === index ? 'block' : 'hidden'
                  }`}
                >
                  <p className="text-gray-600 leading-relaxed text-sm">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* CTA Pelanggan */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200 hover:border-green-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="flex items-start mb-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center text-white shadow-md">
                  <User className="w-8 h-8" />
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Saya Pelanggan</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Butuh layanan jasa cepat dan terpercaya? Pesan sekarang dan nikmati kemudahan layanan TokiToki.
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/6285771062740?text=Halo%20TokiToki,%20saya%20ingin%20memesan%20layanan"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-xl text-center hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm mt-4 inline-block"
              >
                Pesan Layanan
              </a>
            </div>

            {/* CTA Mitra */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200 hover:border-green-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="flex items-start mb-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center text-white shadow-md">
                  <Briefcase className="w-8 h-8" />
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Saya Mitra Layanan</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Bergabunglah dengan TokiToki dan kembangkan bisnis layanan Anda bersama kami di wilayah lokal Anda.
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/6285771062740?text=Halo%20TokiToki,%20saya%20mendaftar%20mitra"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-xl text-center hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm mt-4 inline-block"
              >
                Daftar Jadi Mitra
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
