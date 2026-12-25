import type { Subpage } from '@/types/navigation';

const Protocols: Subpage = {
  name: 'Protocols',
  subpages: [
    {
      name: 'GraphQL in Postman',
      path: '/tools/api/postman/advanced/protocols/graphql-in-postman',
    },
    {
      name: 'gRPC & WS',
      path: '/tools/api/postman/advanced/protocols/grpc-ws',
    },
  ],
};

export default Protocols;
