import type { Subpage } from '@/types/navigation';

const ArchitecturePatterns: Subpage = {
  name: 'Architecture & Patterns',
  subpages: [
    {
      name: 'Feature Folders & Slices',
      path: '/redux/advanced/architecture-patterns/feature-folders-and-slices',
    },
    {
      name: 'Normalization & EntityAdapter',
      path: '/redux/advanced/architecture-patterns/normalization-and-entity-adapter',
    },
    {
      name: 'Code Splitting (Lazy Reducers)',
      path: '/redux/advanced/architecture-patterns/code-splitting-lazy-reducers',
    },
  ],
};

export default ArchitecturePatterns;
