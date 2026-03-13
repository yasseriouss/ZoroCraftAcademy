/**
 * Global TypeScript Interfaces for DesignCraft Academy
 * Used across the application for strict typing.
 */

// --- Base Types ---

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'Available' | 'Coming Soon';
  url?: string;
}

export interface Topic {
  id: string;
  title: string;
  icon: string;       // Lucide icon name, e.g. "Box", "Leaf"
  accentColor: string; // Tailwind color class, e.g. "bg-amber-500"
  description: string;
  lessonsCount: number;
  difficulty: string;
  lessons: Lesson[];
}
