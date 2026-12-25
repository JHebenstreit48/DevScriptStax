import type { Subpage } from '@/types/navigation';

const Triggers: Subpage = {
  name: 'Triggers',
  subpages: [
    {
      name: 'HTTP & Timer',
      path: '/azure-functions/basics/triggers/http-timer',
    },
    {
      name: 'Queue & Service Bus',
      path: '/azure-functions/basics/triggers/queue-service-bus',
    },
  ],
};

export default Triggers;
