import type { Subpage } from '@/types/navigation';

const Persistence: Subpage = {
  name: 'Persistence',
  subpages: [
    {
      name: 'Volumes',
      path: '/railway/advanced/persistence/volumes',
    },
    {
      name: 'Backups & Restores',
      path: '/railway/advanced/persistence/backups-restores',
    },
  ],
};

export default Persistence;
