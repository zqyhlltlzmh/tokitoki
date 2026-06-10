import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Calculator, ShieldAlert, Users } from 'lucide-react';
import tokiLogo from '../assets/TokiToki-logo.png';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-4 lg:px-8 relative">
        {/* Floating Particles for Premium Feel */}
        <div className="absolute top-5 left-[10%] w-2 h-2 bg-green-500 rounded-full opacity-10 animate-ping"></div>
        <div className="absolute top-2 right-[15%] w-1.5 h-1.5 bg-teal-500 rounded-full opacity-10 animate-ping delay-1000"></div>

        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 logo-float group">
            <img
              src={tokiLogo}
              alt="TokiToki Logo"
              className="h-11 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-200"
            />
            <span className="text-xl font-extrabold tracking-wide" style={{color: '#22c55e', fontFamily: "'Poppins', 'Inter', sans-serif", letterSpacing: '0.02em'}}>
              TokiToki
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-gray-700 hover:text-green-600 font-bold transition-all duration-200 relative group px-2 py-1 rounded-lg ${
                isActive('/') ? 'bg-green-50 text-green-600' : ''
              }`}
            >
              Beranda
              <span className={`absolute -bottom-1 left-0 ${isActive('/') ? 'w-full' : 'w-0'} h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-300 group-hover:w-full`}></span>
            </Link>

            <Link
              to="/about"
              className={`text-gray-700 hover:text-green-600 font-bold transition-all duration-200 relative group px-2 py-1 rounded-lg ${
                isActive('/about') ? 'bg-green-50 text-green-600' : ''
              }`}
            >
              Tentang
              <span className={`absolute -bottom-1 left-0 ${isActive('/about') ? 'w-full' : 'w-0'} h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300 group-hover:w-full`}></span>
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className="dropdown-toggle flex items-center space-x-1 text-gray-700 hover:text-green-600 font-bold transition-all duration-200 relative px-2 py-1 rounded-lg">
                <span>Produk</span>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-screen max-w-lg bg-white rounded-xl shadow-2xl border border-gray-100 p-6 z-50">
                  <div className="grid grid-cols-1 gap-4">
                    {/* ToPOS */}
                    <a
                      href="https://tokitoki.cloud/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start p-3 rounded-lg hover:bg-blue-50 transition-colors group/item"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mr-4 text-white">
                        <Calculator className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900 group-hover/item:text-blue-600 transition-colors">ToPOS</h4>
                        <p className="text-xs text-gray-500">Sistem kasir modern lengkap untuk retail & F&B</p>
                      </div>
                    </a>

                    {/* Topan */}
                    <Link
                      to="/topan"
                      className="flex items-start p-3 rounded-lg hover:bg-green-50 transition-colors group/item"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center mr-4 text-white">
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900 group-hover/item:text-green-600 transition-colors">Topan</h4>
                        <p className="text-xs text-gray-500">Platform manajemen bisnis komprehensif</p>
                      </div>
                    </Link>

                    {/* Jasa Layanan */}
                    <Link
                      to="/jasa-layanan"
                      className="flex items-start p-3 rounded-lg hover:bg-purple-50 transition-colors group/item"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-4 text-white">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900 group-hover/item:text-purple-600 transition-colors">Jasa Layanan</h4>
                        <p className="text-xs text-gray-500">Marketplace jasa dengan penyedia terpercaya</p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/product"
              className={`text-gray-700 hover:text-green-600 font-bold transition-all duration-200 relative group px-2 py-1 rounded-lg ${
                isActive('/product') ? 'bg-green-50 text-green-600' : ''
              }`}
            >
              Layanan
              <span className={`absolute -bottom-1 left-0 ${isActive('/product') ? 'w-full' : 'w-0'} h-0.5 bg-gradient-to-r from-orange-400 to-red-500 transition-all duration-300 group-hover:w-full`}></span>
            </Link>

            <Link
              to="/contact"
              className={`text-gray-700 hover:text-green-600 font-bold transition-all duration-200 relative group px-2 py-1 rounded-lg ${
                isActive('/contact') ? 'bg-green-50 text-green-600' : ''
              }`}
            >
              Kontak
              <span className={`absolute -bottom-1 left-0 ${isActive('/contact') ? 'w-full' : 'w-0'} h-0.5 bg-gradient-to-r from-red-400 to-yellow-500 transition-all duration-300 group-hover:w-full`}></span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-gray-50 hover:bg-gray-100 shadow-sm border border-gray-200 text-gray-600"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-2 bg-white">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors ${
                isActive('/') ? 'bg-green-50 text-green-600 font-bold' : ''
              }`}
            >
              Beranda
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors ${
                isActive('/about') ? 'bg-green-50 text-green-600 font-bold' : ''
              }`}
            >
              Tentang
            </Link>
            
            {/* Products (Mobile Direct Links) */}
            <div className="px-4 py-2 border-l-2 border-gray-200 ml-2 space-y-1">
              <span className="block text-xs font-semibold text-gray-400 uppercase mb-2">Produk TokiToki</span>
              <a
                href="https://tokitoki.cloud/"
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1 text-sm text-gray-600 hover:text-blue-600 transition-colors"
              >
                • ToPOS (Smart POS)
              </a>
              <Link
                to="/topan"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-1 text-sm text-gray-600 hover:text-green-600 transition-colors"
              >
                • Topan (Business Suite)
              </Link>
              <Link
                to="/jasa-layanan"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-1 text-sm text-gray-600 hover:text-purple-600 transition-colors"
              >
                • Jasa Layanan (Platform Jasa)
              </Link>
            </div>

            <Link
              to="/product"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors ${
                isActive('/product') ? 'bg-green-50 text-green-600 font-bold' : ''
              }`}
            >
              Layanan
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors ${
                isActive('/contact') ? 'bg-green-50 text-green-600 font-bold' : ''
              }`}
            >
              Kontak
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
