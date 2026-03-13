/**
 * @file About.tsx
 * @description The About Us page providing background on Zoro Craft Academy.
 * @page /about
 */

import React from 'react';
import { Hexagon, Users, Shield, Target } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="w-full min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 bg-amber-500/10 rounded-2xl mb-6">
            <Hexagon size={48} className="text-amber-500" strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-cream mb-6">About Zoro Craft Academy</h1>
          <p className="text-xl text-neutral-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            We believe that high-quality technical education should be accessible, well-structured, and continuously evolving.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-[#1A222C] border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center">
            <Target className="text-amber-500 mb-4" size={32} />
            <h3 className="text-lg font-bold text-cream mb-2">Our Mission</h3>
            <p className="text-neutral-400 text-sm">Bridging the gap between software capability and human expertise through comprehensive, modular learning.</p>
          </div>
          <div className="bg-[#1A222C] border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center">
            <Users className="text-amber-500 mb-4" size={32} />
            <h3 className="text-lg font-bold text-cream mb-2">Community Driven</h3>
            <p className="text-neutral-400 text-sm">Built alongside industry professionals to ensure every lesson has real-world applicability.</p>
          </div>
          <div className="bg-[#1A222C] border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center">
            <Shield className="text-amber-500 mb-4" size={32} />
            <h3 className="text-lg font-bold text-cream mb-2">Always Free</h3>
            <p className="text-neutral-400 text-sm">No paywalls, no subscriptions. The tools of modern manufacturing should be open to all.</p>
          </div>
        </div>

        <div className="prose prose-invert max-w-none text-neutral-300">
          <h2 className="text-2xl font-bold text-cream mb-4 border-b border-white/10 pb-4">Our Story</h2>
          <p className="mb-4">
            Zoro Craft Academy started as a centralized manual for the SWOOD plugin, designed to help woodworkers navigate the complexities of digital manufacturing. As the platform grew, it became apparent that the need for well-structured, accessible documentation extended far beyond a single software package.
          </p>
          <p className="mb-4">
            Today, Zoro Craft serves as an expandable hub for multiple disciplines, ranging from architectural landscaping to precision CAM tool-pathing. Our strict commitment to quality UI/UX ensures that finding exactly what you need is never a hassle.
          </p>
          <p>
            Welcome to the future of technical education.
          </p>
        </div>

      </div>
    </div>
  );
};
