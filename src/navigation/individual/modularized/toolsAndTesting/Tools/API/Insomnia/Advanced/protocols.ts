import type { Subpage } from '@/types/navigation';

const Protocols: Subpage = {
  name: 'Protocols',
  subpages: [
    {
      name: 'GraphQL in Insomnia',
      path: '/tools/api/insomnia/advanced/protocols/graphql-in-insomnia',
    },
    {
      name: 'gRPC & WS',
      path: '/tools/api/insomnia/advanced/protocols/grpc-ws',
    },
  ],
};

export default Protocols;
