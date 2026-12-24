import type { Subpage } from '@/types/navigation';

const SubscriptionsTransport: Subpage = {
  name: 'Subscriptions Transport',
  subpages: [
    {
      name: 'WebSocket Link',
      path: '/apollo/client/advanced/subscriptions-transport/websocket-link',
    },
    {
      name: 'SSE Link',
      path: '/apollo/client/advanced/subscriptions-transport/sse-link',
    },
  ],
};

export default SubscriptionsTransport;
