/**
 * @file TopicCard.tsx
 * @description A display card for a specific module/topic. Used dynamically on the Homepage grid.
 * @page Home
 */

import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Topic } from '../../types';
import { Badge } from '../ui/Badge';

interface TopicCardProps {
  topic: Topic;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  // --- Icon Resolution ---
  // Dynamically resolve the Lucide icon based on the string defined in topicsData.ts
  const IconComponent = (Icons as any)[topic.icon] || Icons.HelpCircle;

  return (
    <Link 
      to={`/topic/${topic.id}`}
      className="group relative flex flex-col h-full bg-[#1A222C] border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/10"
    >
      {/* --- Card Header --- */}
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${topic.accentColor} text-white shadow-lg`}>
          <IconComponent size={28} strokeWidth={2} />
        </div>
        <Badge variant="outline">{topic.difficulty}</Badge>
      </div>

      {/* --- Body --- */}
      <h3 className="text-xl font-bold text-cream mb-2 group-hover:text-amber-500 transition-colors">
        {topic.title}
      </h3>
      <p className="text-sm text-neutral-400 mb-6 flex-grow leading-relaxed">
        {topic.description}
      </p>

      {/* --- Footer --- */}
      <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
        <span className="text-sm font-medium text-neutral-300 flex items-center gap-2">
          <Icons.BookOpen size={16} className="text-amber-500" />
          {topic.lessonsCount} Modules
        </span>
        <span className="text-sm font-medium text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
          Explore <Icons.ArrowRight size={16} />
        </span>
      </div>
    </Link>
  );
};
