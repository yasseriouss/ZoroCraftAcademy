/**
 * @file Home.tsx
 * @description The main landing page. Features the Hero section and Topics Grid.
 * @page /
 */

import React from 'react';
import { topics } from '../data/topicsData';
import { TopicCard } from '../components/topics/TopicCard';
import { Button } from '../components/ui/Button';
import { Layers, Users, Zap } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* --- Hero Section --- */}
      <section className="relative pt-24 pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-charcoal to-charcoal"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Badge className="mb-6">v2.0 Learning Platform</Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-cream mb-8">
            Master the Tools of <br className="hidden md:block"/>
            <span className="text-amber-500">Modern Manufacturing</span>
          </h1>
          <p className="mt-4 text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A free, expandable educational hub covering CAD, woodworking, landscape architecture, and precision manufacturing software.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" onClick={() => document.getElementById('topics-grid')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Topics
            </Button>
            <Button variant="secondary" size="lg">View Curriculum</Button>
          </div>
          
          {/* --- Fast Stats --- */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-8 max-w-3xl mx-auto border-t border-white/10 pt-10">
            <div className="flex flex-col items-center gap-2">
              <Layers className="text-amber-500" size={28} />
              <span className="text-2xl font-bold">{topics.length}</span>
              <span className="text-sm text-neutral-400">Core Topics</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="text-amber-500" size={28} />
              <span className="text-2xl font-bold">Beginner to Advanced</span>
              <span className="text-sm text-neutral-400">Skill Levels</span>
            </div>
            <div className="col-span-2 md:col-span-1 flex flex-col items-center gap-2">
              <Users className="text-amber-500" size={28} />
              <span className="text-2xl font-bold">Free Access</span>
              <span className="text-sm text-neutral-400">No Paywalls</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Topics Grid Section --- */}
      <section id="topics-grid" className="py-24 bg-[#161C24]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-cream mb-4 flex items-center gap-3">
              <Layers className="text-amber-500" /> Available Pathways
            </h2>
            <p className="text-neutral-400 max-w-2xl text-lg">
              Select a module below to view the available lessons, resources, and structured courses.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Local Badge override for Hero since we want a specific glow
const Badge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={`inline-flex items-center px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 text-sm font-medium ${className}`}>
    {children}
  </div>
);
