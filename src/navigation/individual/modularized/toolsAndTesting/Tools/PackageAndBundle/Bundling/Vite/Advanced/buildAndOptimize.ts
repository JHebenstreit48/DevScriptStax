import type { Subpage } from '@/types/navigation';

const BuildAndOptimize: Subpage = {
  name: 'Build & Optimize',
  subpages: [
    {
      name: 'Build Options',
      path: '/vite/advanced/build-and-optimize/build-options',
    },
    {
      name: 'Code Splitting',
      path: '/vite/advanced/build-and-optimize/code-splitting',
    },
  ],
};

export default BuildAndOptimize;
