// src/components/layout/Header.tsx
import React, { useState, useEffect } from 'react';
import { Home, Megaphone, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-xl border-b border-gray-200/50' 
        : 'bg-white shadow-lg border-b border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-18">
          
          {/* Logo amélioré */}
          <a href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <img className='h-15 w-15' src="/favicon.ico" alt="" />
             </div>
            <div>
              <span className="text-xl lg:text-2xl font-black text-gray-900 group-hover:text-violet-600 transition-colors">
                RRL Ouaké
              </span>
              <div className="hidden sm:block text-xs text-gray-500 font-medium -mt-1">
               Radio Rurale Locale de Ouaké
              </div>
            </div>
          </a>

          {/* Navigation Desktop améliorée */}
          <nav className="hidden md:flex items-center space-x-2">
            <a 
              href="/" 
              className="group relative flex items-center space-x-3 px-5 py-3 rounded-2xl text-gray-700 hover:text-violet-600 hover:bg-gradient-to-r hover:from-violet-50 hover:to-purple-50 transition-all duration-300 font-semibold"
            >
              <div className="w-8 h-8 bg-violet-100 rounded-xl flex items-center justify-center group-hover:bg-violet-200 group-hover:scale-110 transition-all duration-300">
                <Home size={18} className="text-violet-600" />
              </div>
              <span>Accueil</span>
              <div className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-violet-600 to-purple-600 group-hover:w-8 group-hover:left-4 transition-all duration-300 rounded-full"></div>
            </a>
            
            <a 
              href="/annonces" 
              className="group relative flex items-center space-x-3 px-5 py-3 rounded-2xl text-gray-700 hover:text-violet-600 hover:bg-gradient-to-r hover:from-violet-50 hover:to-purple-50 transition-all duration-300 font-semibold"
            >
              <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 group-hover:scale-110 transition-all duration-300 relative">
                <Megaphone size={18} className="text-red-600" />
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <span>Annonces</span>
              <div className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-violet-600 to-purple-600 group-hover:w-8 group-hover:left-4 transition-all duration-300 rounded-full"></div>
            </a>
          </nav>

          {/* Menu toggle mobile amélioré */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex items-center justify-center w-12 h-12 rounded-2xl text-gray-600 hover:text-violet-600 hover:bg-gradient-to-r hover:from-violet-50 hover:to-purple-50 transition-all duration-300"
          >
            <div className="relative">
              {isMenuOpen ? (
                <X size={24} className="rotate-0 transition-transform duration-300" />
              ) : (
                <Menu size={24} className="rotate-0 transition-transform duration-300" />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Menu Mobile amélioré */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg border-b shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-3">
            
            <a 
              href="/" 
              className="flex items-center space-x-4 px-6 py-4 rounded-2xl text-gray-700 hover:text-violet-600 hover:bg-gradient-to-r hover:from-violet-50 hover:to-purple-50 transition-all duration-300 font-semibold group"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center group-hover:bg-violet-200 group-hover:scale-110 transition-all duration-300">
                <Home size={22} className="text-violet-600" />
              </div>
              <div>
                <div className="text-lg">Accueil</div>
                <div className="text-sm text-gray-500">Page principale</div>
              </div>
            </a>
            
            <a 
              href="/annonces" 
              className="flex items-center space-x-4 px-6 py-4 rounded-2xl text-gray-700 hover:text-violet-600 hover:bg-gradient-to-r hover:from-violet-50 hover:to-purple-50 transition-all duration-300 font-semibold group"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center group-hover:bg-red-200 group-hover:scale-110 transition-all duration-300 relative">
                <Megaphone size={22} className="text-red-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border border-white"></div>
              </div>
              <div>
                <div className="text-lg">Annonces</div>
                <div className="text-sm text-gray-500">Informations importantes</div>
              </div>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};