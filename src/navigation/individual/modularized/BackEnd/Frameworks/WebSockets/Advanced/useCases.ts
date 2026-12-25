import type { Subpage } from '@/types/navigation';

const UseCases: Subpage = {
  name: 'Use Cases',
  subpages: [
    {
      name: 'Real-Time Chat',
      path: '/frameworks/websockets/advanced/use-cases/chat',
    },
    {
      name: 'Live Notifications & Updates',
      path: '/frameworks/websockets/advanced/use-cases/notifications',
    },
    {
      name: 'Collaborative Editing',
      path: '/frameworks/websockets/advanced/use-cases/collaboration',
    },
    {
      name: 'Live Data Feeds',
      path: '/frameworks/websockets/advanced/use-cases/live-data',
    },
  ],
};

export default UseCases;
