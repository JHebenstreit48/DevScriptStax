import type { Subpage } from '@/types/navigation';

const Triggers: Subpage = {
  name: 'Triggers',
  subpages: [
    {
      name: 'HTTP & Events',
      path: '/google-cloud-functions/basics/triggers/http-events',
    },
    {
      name: 'Pub/Sub & Storage',
      path: '/google-cloud-functions/basics/triggers/pubsub-storage',
    },
  ],
};

export default Triggers;
