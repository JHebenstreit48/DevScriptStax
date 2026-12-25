import type { Subpage } from '@/types/navigation';

const Quality: Subpage = {
  name: 'Quality & CI',
  subpages: [
    {
      name: 'Coverage',
      path: '/dart/testing/quality/coverage',
    },
    {
      name: 'CI Setup',
      path: '/dart/testing/quality/ci',
    },
  ],
};

export default Quality;
