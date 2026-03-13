/**
 * @file Footer.tsx
 * @description Standard page footer containing copyright and links.
 * @page Global (rendered in App.tsx)
 */

import React from 'react';
import { Hexagon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="w-full border-t border-white/10 bg-[#161C24] py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* --- Brand & Copyright --- */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-2 opacity-50">
            <Hexagon size={20} />
            <span className="font-semibold tracking-wide">Zoro Craft</span>
          </div>
          <p className="text-sm text-neutral-500">
            &copy; {new Date().getFullYear()} Zoro Craft Academy. Built for creators.
          </p>
        </div>

        {/* --- Link Columns --- */}
        <div className="flex gap-8 text-sm text-neutral-400">
          <Link to="/terms" className="hover:text-amber-500 transition-colors">{t('terms')}</Link>
          <Link to="/privacy" className="hover:text-amber-500 transition-colors">{t('privacy')}</Link>
          <Link to="/contact" className="hover:text-amber-500 transition-colors">{t('contact')}</Link>
        </div>
      </div>
    </footer>
  );
};
