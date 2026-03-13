/**
 * @file Breadcrumb.tsx
 * @description Hierarchical navigation trail.
 * @page TopicDetail
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbProps {
  targetName: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ targetName }) => {
  return (
    <nav className="flex items-center text-sm font-medium text-neutral-400 py-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link to="/" className="hover:text-amber-500 transition-colors flex items-center gap-1.5">
        <Home size={16} /> Home
      </Link>
      <ChevronRight size={16} className="mx-2 opacity-50" />
      <span className="text-cream">{targetName}</span>
    </nav>
  );
};
