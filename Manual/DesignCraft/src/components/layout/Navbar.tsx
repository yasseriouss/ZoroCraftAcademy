/**
 * @file Navbar.tsx
 * @description Top navigation bar persistent across all routes. Contains logo, topic dropdown, and main links.
 * @page Global (rendered in App.tsx)
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Hexagon, Menu, Search, Globe } from 'lucide-react';
import { SearchModal } from '../ui/SearchModal';
import { useLanguage } from '../../context/LanguageContext';

export const Navbar: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-charcoal/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* --- Logo Section --- */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-amber-500 p-1.5 rounded-lg text-charcoal group-hover:bg-amber-400 transition-colors">
                <Hexagon size={24} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight text-cream">
                Zoro Craft <span className="text-amber-500 font-medium">Academy</span>
              </span>
            </Link>

            {/* --- Desktop Navigation --- */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
                {t('home')}
              </Link>
              <div className="relative group cursor-pointer">
                <span className="text-sm font-medium text-neutral-300 hover:text-white transition-colors flex items-center gap-1">
                  {t('topics')}
                </span>
              </div>
              <Link to="/about" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">
                {t('about')}
              </Link>
              <div className="h-4 w-px bg-white/20 mx-2"></div>
              
              {/* Language Toggle Button */}
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white hover:bg-white/10 transition-all uppercase tracking-wider"
                title="Toggle Language (English / Arabic)"
              >
                <Globe size={14} className="text-amber-500" />
                {language === 'en' ? 'AR' : 'EN'}
              </button>

              <button 
                onClick={() => setIsSearchOpen(true)}
                className="text-neutral-400 hover:text-white transition-colors"
                title={t('search')}
              >
                <Search size={18} />
              </button>
            </div>

            {/* --- Mobile Menu Toggle --- */}
            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="text-neutral-400 hover:text-white"
              >
                <Search size={20} />
              </button>
              <button className="text-neutral-300 hover:text-white p-2">
                <Menu size={24} />
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* --- Global Search Modal --- */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
