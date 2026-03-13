/**
 * @file SearchModal.tsx
 * @description A modal component offering site-wide functional search across Topics and Lessons.
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, BookOpen, Layers } from 'lucide-react';
import { topics } from '../../data/topicsData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      
      // Prevent body scrolling
      document.body.style.overflow = 'hidden';
    } else {
      setQuery('');
      document.body.style.overflow = 'unset';
    }
    
    return () => { document.body.style.overflow = 'unset'; }
  }, [isOpen]);

  if (!isOpen) return null;

  // --- Search Logic ---
  const q = query.toLowerCase().trim();
  
  const filteredTopics = q ? topics.filter(t => 
    t.title.toLowerCase().includes(q) || 
    t.description.toLowerCase().includes(q)
  ) : [];

  const filteredLessons = q ? topics.flatMap(t => 
    t.lessons
      .filter(l => l.title.toLowerCase().includes(q))
      .map(l => ({ ...l, topicId: t.id, topicTitle: t.title }))
  ) : [];

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-32 px-4 backdrop-blur-sm bg-black/60 transition-opacity">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose}></div>
      
      <div className="relative w-full max-w-2xl bg-charcoal outline outline-1 outline-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* --- Search Input Header --- */}
        <div className="flex items-center px-4 py-4 border-b border-white/10">
          <Search className="text-neutral-400 mr-3" size={24} />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent border-none outline-none text-xl text-cream placeholder-neutral-500"
            placeholder="Search topics, modules, lessons..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
          />
          <button 
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* --- Search Results Body --- */}
        <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar">
          {!q && (
            <div className="text-center text-neutral-500 py-10">
              <Search className="mx-auto mb-3 opacity-20" size={48} />
              <p>Type to start searching through the curriculum.</p>
            </div>
          )}

          {q && filteredTopics.length === 0 && filteredLessons.length === 0 && (
            <div className="text-center text-neutral-500 py-10">
              <p>No results found for "<span className="text-cream">{query}</span>"</p>
            </div>
          )}

          {/* Topics Results */}
          {filteredTopics.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3 px-2">Topics</h3>
              <div className="space-y-1">
                {filteredTopics.map(t => (
                  <button
                    key={t.id}
                    onClick={() => handleNavigate(`/topic/${t.id}`)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors text-left"
                  >
                    <div className={`p-2 rounded-lg ${t.accentColor} text-white`}>
                      <Layers size={18} />
                    </div>
                    <div>
                      <div className="font-semibold text-cream">{t.title}</div>
                      <div className="text-xs text-neutral-400 line-clamp-1">{t.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Lessons Results */}
          {filteredLessons.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3 px-2">Lessons</h3>
              <div className="space-y-1">
                {filteredLessons.map(l => (
                  <button
                    key={l.id}
                    onClick={() => handleNavigate(`/topic/${l.topicId}`)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors text-left border border-transparent hover:border-white/5"
                  >
                    <div className="p-2 rounded-lg bg-charcoal border border-white/10 text-amber-500">
                      <BookOpen size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-cream flex items-center justify-between">
                        {l.title}
                        <span className="text-xs font-normal px-2 py-0.5 rounded bg-white/5 text-neutral-400">
                          {l.status}
                        </span>
                      </div>
                      <div className="text-xs text-neutral-400 mt-1">
                        Found in: <span className="text-amber-500">{l.topicTitle}</span> • {l.difficulty} • {l.duration}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>
        
        {/* Footer */}
        <div className="px-4 py-3 border-t border-white/10 bg-black/20 text-xs text-neutral-500 flex justify-between">
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 mx-1 font-sans">ESC</kbd> to close</span>
          <span>Zoro Craft Global Search</span>
        </div>

      </div>
    </div>
  );
};
