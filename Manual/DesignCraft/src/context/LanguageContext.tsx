import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    home: 'Home',
    topics: 'Topics',
    about: 'About',
    terms: 'Terms',
    privacy: 'Privacy',
    contact: 'Contact',
    search: 'Search Curriculum',
    explore: 'Explore Topics',
    view_curriculum: 'View Curriculum',
    hero_title: 'Master the Tools of Modern Manufacturing',
    hero_desc: 'A free, expandable educational hub covering CAD, woodworking, landscape architecture, and precision manufacturing software.',
    fast_stats_modules: 'Modules',
    fast_stats_lessons: 'Lessons',
    fast_stats_level: 'Difficulty spanning Beginner to Advanced',
    available_now: 'Available Topics',
    course_catalog: 'The Zoro Craft Course Catalog',
    coming_soon: 'Coming Soon',
    about_module: 'About this Module',
    lessons: 'Lessons',
    progress: 'Progress',
    no_account: 'No Account Required',
  },
  ar: {
    home: 'الرئيسية',
    topics: 'المواضيع',
    about: 'عن المنصة',
    terms: 'الشروط',
    privacy: 'الخصوصية',
    contact: 'تواصل معنا',
    search: 'ابحث في المنهج',
    explore: 'استكشف المواضيع',
    view_curriculum: 'عرض المنهج',
    hero_title: 'أتقن أدوات التصنيع الحديثة',
    hero_desc: 'مركز تعليمي مجاني وقابل للتوسيع يغطي برامج التصميم بمساعدة الحاسوب، والنجارة، وعمارة البيئة، والتصنيع الدقيق.',
    fast_stats_modules: 'وحدات',
    fast_stats_lessons: 'دروس',
    fast_stats_level: 'مستويات من المبتدئ إلى المتقدم',
    available_now: 'المواضيع المتاحة',
    course_catalog: 'دليل دورات ديزاين كرافت',
    coming_soon: 'قريباً',
    about_module: 'عن هذه الوحدة',
    lessons: 'الدروس',
    progress: 'التقدم',
    no_account: 'لا يتطلب حساب',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Check local storage for language preference
    const savedLang = localStorage.getItem('zorocraft_lang') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
      setLanguage(savedLang);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    localStorage.setItem('zorocraft_lang', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <Context.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </Context.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const Context = LanguageContext; // Alias for internal use
