import type { Subpage } from '@/types/navigation';

const Using: Subpage = {
  name: 'Using SQLite',
  subpages: [
    {
      name: 'sqlite3 CLI',
      path: '/sqlite/basics/using/sqlite3-cli',
    },
    {
      name: 'Python',
      path: '/sqlite/basics/using/python',
    },
    {
      name: 'Node.js',
      path: '/sqlite/basics/using/nodejs',
    },
  ],
};

export default Using;
