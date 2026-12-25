import type { Subpage } from '@/types/navigation';

const SQLBasics: Subpage = {
  name: 'SQL Basics',
  subpages: [
    {
      name: 'Data Types',
      path: '/sqlite/basics/sql-basics/data-types',
    },
    {
      name: 'Tables & Schema',
      path: '/sqlite/basics/sql-basics/tables-and-schema',
    },
    {
      name: 'CRUD',
      path: '/sqlite/basics/sql-basics/crud',
    },
    {
      name: 'Filtering & Sorting',
      path: '/sqlite/basics/sql-basics/filtering-and-sorting',
    },
    {
      name: 'Joins (Intro)',
      path: '/sqlite/basics/sql-basics/joins-intro',
    },
  ],
};

export default SQLBasics;
