/**
 * @file TopicHero.tsx
 * @description The large banner at the top of a individual topic page.
 * @page TopicDetail
 */

import React from 'react';
import * as Icons from 'lucide-react';
import { Topic } from '../../types';

interface TopicHeroProps {
  topic: Topic;
}

export const TopicHero: React.FC<TopicHeroProps> = ({ topic }) => {
  const IconComponent = (Icons as any)[topic.icon] || Icons.HelpCircle;

  return (
    <div className={`w-full relative overflow-hidden ${topic.accentColor} pt-20 pb-16`}>
      {/* --- Background Pattern --- */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white to-transparent mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-8">
        
        {/* --- Icon Graphic --- */}
        <div className="flex-shrink-0 bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/20 shadow-2xl">
          <IconComponent size={64} className="text-white drop-shadow-md" strokeWidth={1.5} />
        </div>

        {/* --- Text Content --- */}
        <div className="text-center md:text-left text-white max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-sm">
            {topic.title}
          </h1>
          <p className="text-lg md:text-xl font-medium opacity-90 leading-relaxed mb-6">
            {topic.description}
          </p>
          
          {/* --- Quick Stats --- */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm font-semibold opacity-90">
            <span className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-full">
              <Icons.BookOpen size={16} /> {topic.lessonsCount} Modules
            </span>
            <span className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-full">
              <Icons.BarChart2 size={16} /> {topic.difficulty}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
