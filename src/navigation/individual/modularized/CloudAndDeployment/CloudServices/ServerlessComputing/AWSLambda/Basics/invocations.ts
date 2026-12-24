import type { Subpage } from '@/types/navigation';

const Invocations: Subpage = {
  name: 'Invocations',
  subpages: [
    {
      name: 'Sync vs Async',
      path: '/aws-lambda/basics/invocations/sync-vs-async',
    },
    {
      name: 'Event Sources',
      path: '/aws-lambda/basics/invocations/event-sources',
    },
  ],
};

export default Invocations;
