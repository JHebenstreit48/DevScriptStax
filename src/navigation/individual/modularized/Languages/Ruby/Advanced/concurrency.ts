import type { Subpage } from '@/types/navigation';

const Concurrency: Subpage = {
  name: 'Concurrency',
  subpages: [
    {
      name: 'Threads & Fibers',
      path: '/languages/ruby/advanced/concurrency/threads-fibers',
    },
    {
      name: 'Ractors',
      path: '/languages/ruby/advanced/concurrency/ractors',
    },
  ],
};

export default Concurrency;
