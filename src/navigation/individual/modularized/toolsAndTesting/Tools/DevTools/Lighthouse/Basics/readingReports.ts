import type { Subpage } from '@/types/navigation';

const ReadingReports: Subpage = {
  name: 'Reading Reports',
  subpages: [
    {
      name: 'Reports & Categories',
      path: '/lighthouse/reports-and-categories',
    },
    {
      name: 'Interpreting Tips & Opportunities',
      path: '/lighthouse/tips-and-opportunities',
    },
  ],
};

export default ReadingReports;
