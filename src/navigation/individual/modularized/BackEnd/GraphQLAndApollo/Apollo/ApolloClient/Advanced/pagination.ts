import type { Subpage } from '@/types/navigation';

const Pagination: Subpage = {
  name: 'Pagination',
  subpages: [
    {
      name: 'Offset',
      path: '/apollo/client/advanced/pagination/offset',
    },
    {
      name: 'Cursor/Relay',
      path: '/apollo/client/advanced/pagination/cursor-relay',
    },
  ],
};

export default Pagination;
