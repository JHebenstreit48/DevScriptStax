import type { Subpage } from '@/types/navigation';

const SubscriptionsTransport: Subpage = {
  name: 'Subscriptions Transport',
  subpages: [
    {
      name: 'WebSocket (graphql-ws)',
      path: '/apollo/server/advanced/subscriptions-transport/websocket',
    },
    {
      name: 'SSE (graphql-sse)',
      path: '/apollo/server/advanced/subscriptions-transport/sse',
    },
  ],
};

export default SubscriptionsTransport;
