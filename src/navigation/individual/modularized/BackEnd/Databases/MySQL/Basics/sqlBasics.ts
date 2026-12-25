import type { Subpage } from '@/types/navigation';

const SQLBasics: Subpage = {
  name: 'SQL Basics',
  subpages: [
    {
      name: 'Data Types',
      path: '/mysql/basics/sql-basics/data-types',
    },
    {
      name: 'Tables',
      path: '/mysql/basics/sql-basics/tables',
    },
    {
      name: 'CRUD',
      path: '/mysql/basics/sql-basics/crud',
    },
  ],
};

export default SQLBasics;
