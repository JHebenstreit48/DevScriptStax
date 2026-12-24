import type { Subpage } from '@/types/navigation';

const RTKQuery: Subpage = {
  name: 'RTK Query',
  subpages: [
    {
      name: 'Queries & Mutations',
      path: '/redux/intermediate/rtk-query/queries-and-mutations',
    },
    {
      name: 'Cache & Invalidation',
      path: '/redux/intermediate/rtk-query/cache-and-invalidation',
    },
    {
      name: 'Error Handling & Retries',
      path: '/redux/intermediate/rtk-query/error-handling-and-retries',
    },
  ],
};

export default RTKQuery;
