import type { Subpage } from '@/types/navigation';

const GettingStarted: Subpage = {
  name: 'Getting Started',
  subpages: [
    {
      name: 'Overview & Scoring',
      path: '/lighthouse/overview',
    },
    {
      name: 'Running in Chrome',
      path: '/lighthouse/chrome',
    },
  ],
};

export default GettingStarted;
