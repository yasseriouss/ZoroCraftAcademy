import { Topic } from '../types';

/**
 * topicsData.ts
 * Single source of truth for all modules and topics in the academy.
 * 
 * TO ADD A NEW TOPIC: duplicate any topic object below and update its fields.
 */

export const topics: Topic[] = [
  {
    id: 'swood',
    title: 'SWOOD Plugin',
    icon: 'Hammer',
    accentColor: 'bg-amber-600',
    description: 'Master the premier woodworking plugin for SolidWorks. Learn nesting, CAM, connectors, and custom panel design.',
    lessonsCount: 6,
    difficulty: 'Beginner to Advanced',
    lessons: [
      { id: 'sw1', title: 'SWOOD Design', duration: '120 mins', difficulty: 'Beginner', status: 'Available', url: '/platform/en.html' },
      { id: 'sw2', title: 'SWOOD CAM', duration: '150 mins', difficulty: 'Intermediate', status: 'Available', url: '/platform/en.html' },
      { id: 'sw3', title: 'SWOODBox', duration: '90 mins', difficulty: 'Intermediate', status: 'Available', url: '/platform/en.html' },
      { id: 'sw4', title: 'Nesting Workflows', duration: '60 mins', difficulty: 'Advanced', status: 'Available', url: '/platform/en.html' },
      { id: 'sw5', title: 'Connectors & Joints', duration: '75 mins', difficulty: 'Intermediate', status: 'Available', url: '/platform/en.html' },
      { id: 'sw6', title: 'Tool Simulation', duration: '45 mins', difficulty: 'Advanced', status: 'Available', url: '/platform/en.html' }
    ]
  },
  {
    id: 'solidworks',
    title: 'SolidWorks Core',
    icon: 'Settings',
    accentColor: 'bg-charcoal',
    description: 'Comprehensive guide to 3D parametric modeling, assemblies, and detailed technical drawings.',
    lessonsCount: 12,
    difficulty: 'Beginner to Advanced',
    lessons: [
      { id: 'sol1', title: 'Interface & Sketching Basics', duration: '30 mins', difficulty: 'Beginner', status: 'Coming Soon' },
      { id: 'sol2', title: 'Advanced Surface Modeling', duration: '120 mins', difficulty: 'Advanced', status: 'Coming Soon' },
      { id: 'sol3', title: 'Assembly Mate References', duration: '45 mins', difficulty: 'Intermediate', status: 'Coming Soon' }
    ]
  },
  {
    id: 'cadcam',
    title: 'CAD/CAM Manufacturing',
    icon: 'Cpu',
    accentColor: 'bg-blue-600',
    description: 'Bridge the gap between digital design and physical production with precision toolpaths.',
    lessonsCount: 8,
    difficulty: 'Advanced',
    lessons: [
      { id: 'cam1', title: 'Introduction to G-Code', duration: '40 mins', difficulty: 'Beginner', status: 'Coming Soon' },
      { id: 'cam2', title: '3-Axis Milling Strategies', duration: '85 mins', difficulty: 'Intermediate', status: 'Coming Soon' },
      { id: 'cam3', title: 'Tool Library Management', duration: '50 mins', difficulty: 'Intermediate', status: 'Coming Soon' }
    ]
  },
  {
    id: 'rhino',
    title: 'Rhino 3D',
    icon: 'PenTool',
    accentColor: 'bg-neutral-800',
    description: 'Explore free-form NURBS modeling for industrial design, architecture, and jewelry.',
    lessonsCount: 6,
    difficulty: 'Intermediate',
    lessons: [
      { id: 'rh1', title: 'NURBS Curves & Surfaces', duration: '55 mins', difficulty: 'Beginner', status: 'Coming Soon' },
      { id: 'rh2', title: 'SubD Modeling Techniques', duration: '75 mins', difficulty: 'Intermediate', status: 'Coming Soon' },
      { id: 'rh3', title: 'Grasshopper Introduction', duration: '120 mins', difficulty: 'Advanced', status: 'Coming Soon' }
    ]
  },
  {
    id: 'landscape',
    title: 'Landscape Principles',
    icon: 'Leaf',
    accentColor: 'bg-forest-700',
    description: 'Design beautiful, sustainable outdoor spaces using modern topographical CAD tools.',
    lessonsCount: 4,
    difficulty: 'Beginner',
    lessons: [
      { id: 'land1', title: 'Topography & Contours', duration: '30 mins', difficulty: 'Beginner', status: 'Coming Soon' },
      { id: 'land2', title: 'Hardscape vs Softscape', duration: '45 mins', difficulty: 'Beginner', status: 'Coming Soon' },
      { id: 'land3', title: 'Water Runoff Strategies', duration: '60 mins', difficulty: 'Intermediate', status: 'Coming Soon' }
    ]
  },
  {
    id: 'woodworking',
    title: 'Digital Woodworking',
    icon: 'Axe',
    accentColor: 'bg-amber-800',
    description: 'Transform raw timber into engineered furniture through digital joints and hardware planning.',
    lessonsCount: 7,
    difficulty: 'Beginner to Advanced',
    lessons: [
      { id: 'wood1', title: 'Grain Direction in CAD', duration: '20 mins', difficulty: 'Beginner', status: 'Coming Soon' },
      { id: 'wood2', title: 'Parametric Cabinetry', duration: '110 mins', difficulty: 'Intermediate', status: 'Coming Soon' },
      { id: 'wood3', title: 'Joinery Tolerances', duration: '65 mins', difficulty: 'Advanced', status: 'Coming Soon' }
    ]
  }
];
