import type { Subpage } from '@/types/navigation';

const AsyncConcurrency: Subpage = {
  name: 'Async & Concurrency',
  subpages: [
    {
      name: 'Async/Await',
      path: '/languages/rust/advanced/async-concurrency/async-await',
    },
    {
      name: 'Threads & Channels',
      path: '/languages/rust/advanced/async-concurrency/threads-channels',
    },
    {
      name: 'Tokio Basics',
      path: '/languages/rust/advanced/async-concurrency/tokio-basics',
    },
  ],
};

export default AsyncConcurrency;
