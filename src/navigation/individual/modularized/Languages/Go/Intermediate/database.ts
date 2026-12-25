import type { Subpage } from '@/types/navigation';

const Database: Subpage = {
  name: 'Database (Go)',
  subpages: [
    {
      name: 'database/sql Basics',
      path: '/go/intermediate/database/sql-basics',
    },
    {
      name: 'Drivers & ORM',
      path: '/go/intermediate/database/drivers-orm',
    },
  ],
};

export default Database;
