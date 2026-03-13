/**
 * @file TopicDetail.tsx
 * @description Dynamic page displaying the lessons and overview of a specific topic selected from the Home grid.
 * @page /topic/:id
 */

import React, { useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { topics } from '../data/topicsData';
import { TopicHero } from '../components/topics/TopicHero';
import { LessonCard } from '../components/topics/LessonCard';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { Info, BookOpen, Layers, CheckCircle } from 'lucide-react';

export const TopicDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  // Find the exact topic from /data/topicsData.ts
  const topic = useMemo(() => topics.find(t => t.id === id), [id]);

  if (!topic) {
    return <Navigate to="/" replace />;
  }

  // Calculate generic progress (purely UI demonstration as requested)
  const calculateProgress = () => {
    if (topic.id === 'swood') return 33;
    return 0;
  };

  return (
    <div className="w-full min-h-screen bg-charcoal pb-24">
      <TopicHero topic={topic} />
      <Breadcrumb targetName={topic.title} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col lg:flex-row gap-8">
        
        {/* --- Main Content Area (Lessons) --- */}
        <div className="flex-1">
          <div className="mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
              <BookOpen className="text-amber-500" /> Curriculum
            </h2>
            <p className="text-neutral-400">Master {topic.title} through these curated steps.</p>
          </div>

          <div className="space-y-4">
            {topic.lessons.map((lesson, idx) => (
              <LessonCard key={lesson.id} lesson={lesson} index={idx} />
            ))}
          </div>
        </div>

        {/* --- Sidebar (Overview & Progress) --- */}
        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-[#1A222C] border border-white/5 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2 border-b border-white/10 pb-4">
              <Info size={18} className="text-amber-500" /> About Module
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-6">
              {topic.description}
            </p>
            
            <h4 className="font-semibold text-sm mb-3">Topic Progress</h4>
            <div className="w-full bg-charcoal rounded-full h-2.5 mb-2 border border-white/5">
              <div 
                className={`h-2.5 rounded-full ${topic.accentColor} transition-all duration-1000`} 
                style={{ width: `${calculateProgress()}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-neutral-500">
              <span>{calculateProgress()}% Completed</span>
              <span>{topic.lessons.length} Lessons</span>
            </div>
          </div>

          <div className="bg-[#1A222C] border border-white/5 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2 border-b border-white/10 pb-4">
              <Layers size={18} className="text-amber-500" /> Resources
            </h3>
            <ul className="space-y-3">
              <li className="text-sm text-neutral-400 flex items-center gap-2 cursor-not-allowed opacity-50"><CheckCircle size={14}/> Official Documentation</li>
              <li className="text-sm text-neutral-400 flex items-center gap-2 cursor-not-allowed opacity-50"><CheckCircle size={14}/> Example Files (.zip)</li>
              <li className="text-sm text-neutral-400 flex items-center gap-2 cursor-not-allowed opacity-50"><CheckCircle size={14}/> Keyboard Shortcuts</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};
