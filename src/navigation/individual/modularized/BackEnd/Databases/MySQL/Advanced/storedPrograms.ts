import type { Subpage } from '@/types/navigation';

const StoredPrograms: Subpage = {
  name: 'Stored Programs',
  subpages: [
    {
      name: 'Stored Procedures',
      path: '/mysql/advanced/stored-programs/stored-procedures',
    },
    {
      name: 'Functions',
      path: '/mysql/advanced/stored-programs/functions',
    },
    {
      name: 'Triggers',
      path: '/mysql/advanced/stored-programs/triggers',
    },
    {
      name: 'Events',
      path: '/mysql/advanced/stored-programs/events',
    },
  ],
};

export default StoredPrograms;
