import type { Subpage } from '@/types/navigation';

const Databases: Subpage = {
  name: 'Databases',
  subpages: [
    {
      name: 'Postgres on Fly',
      path: '/fly/advanced/databases/postgres-on-fly',
    },
    {
      name: 'HA & Backups',
      path: '/fly/advanced/databases/ha-backups',
    },
  ],
};

export default Databases;
