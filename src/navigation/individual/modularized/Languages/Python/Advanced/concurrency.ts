import type { Subpage } from '@/types/navigation';

const Concurrency: Subpage = {
  name: 'Concurrency',
  subpages: [
    {
      name: 'Multithreading',
      path: '/languages/python/advanced/concurrency/multithreading',
    },
    {
      name: 'Multiprocessing',
      path: '/languages/python/advanced/concurrency/multiprocessing',
    },
    {
      name: 'Async/Await & Asyncio',
      path: '/languages/python/advanced/concurrency/async-await-and-asyncio',
    },
  ],
};

export default Concurrency;
