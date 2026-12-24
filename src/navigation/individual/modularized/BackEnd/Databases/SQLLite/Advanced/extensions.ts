import type { Subpage } from '@/types/navigation';

const Extensions: Subpage = {
  name: 'Extensions',
  subpages: [
    {
      name: 'FTS5',
      path: '/sqlite/advanced/extensions/fts5',
    },
    {
      name: 'JSON1',
      path: '/sqlite/advanced/extensions/json1',
    },
    {
      name: 'R*Tree',
      path: '/sqlite/advanced/extensions/rtree',
    },
  ],
};

export default Extensions;
