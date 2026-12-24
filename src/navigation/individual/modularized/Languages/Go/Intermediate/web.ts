import type { Subpage } from '@/types/navigation';

const Web: Subpage = {
  name: 'Web APIs (Go)',
  subpages: [
    {
      name: 'net/http Server',
      path: '/go/intermediate/web/net-http-server',
    },
    {
      name: 'Routing & Middleware',
      path: '/go/intermediate/web/routing-middleware',
    },
    {
      name: 'JSON (encoding/json)',
      path: '/go/intermediate/web/encoding-json',
    },
  ],
};

export default Web;
