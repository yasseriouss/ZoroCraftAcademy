/**
 * @file LessonCard.tsx
 * @description Renders individual lesson data on a Topic detail page. Includes status badges.
 * @page TopicDetail
 */

import React from 'react';
import { PlayCircle, Clock, Lock } from 'lucide-react';
import { Lesson } from '../../types';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';

interface LessonCardProps {
  lesson: Lesson;
  index: number;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, index }) => {
  const isAvailable = lesson.status === 'Available';

  return (
    <div className={cn(
      "flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-xl border transition-all duration-200",
      isAvailable 
        ? "bg-[#1A222C] border-white/10 hover:border-amber-500/30 hover:shadow-lg cursor-pointer group" 
        : "bg-charcoal border-white/5 opacity-75 cursor-not-allowed"
    )}>
      
      {/* --- Number Indicator --- */}
      <div className={cn(
        "flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-lg font-bold",
        isAvailable ? "bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-charcoal transition-colors" : "bg-white/5 text-neutral-500"
      )}>
        {index + 1}
      </div>

      {/* --- Core Info --- */}
      <div className="flex-grow">
        <div className="flex items-center gap-3 mb-1">
          <h4 className={cn("text-lg font-semibold", isAvailable ? "text-cream" : "text-neutral-400")}>
            {lesson.title}
          </h4>
          {!isAvailable && <Badge variant="warning">Coming Soon</Badge>}
        </div>
        <div className="flex items-center gap-4 text-sm text-neutral-400">
          <span className="flex items-center gap-1.5"><Clock size={14} /> {lesson.duration}</span>
          <span className="flex items-center gap-1.5">• {lesson.difficulty}</span>
        </div>
      </div>

      {/* --- Action Target --- */}
      <div className="sm:ml-auto mt-2 sm:mt-0">
        {isAvailable ? (
          <a href={lesson.url} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber-500/20 text-amber-500 group-hover:bg-amber-500 group-hover:text-charcoal transition-all">
            <PlayCircle size={20} fill="currentColor" className="text-charcoal opacity-0 group-hover:opacity-100 absolute transition-opacity" />
            <PlayCircle size={20} className="group-hover:opacity-0 transition-opacity" />
          </a>
        ) : (
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-charcoal text-neutral-500 border border-white/5">
            <Lock size={16} />
          </div>
        )}
      </div>

    </div>
  );
};
