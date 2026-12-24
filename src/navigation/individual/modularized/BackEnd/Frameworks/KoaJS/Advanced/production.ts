import type { Subpage } from '@/types/navigation';

const Production: Subpage = {
  name: 'Production',
  subpages: [
    {
      name: 'Trust Proxy',
      path: '/frameworks/koa/advanced/production/trust-proxy',
    },
    {
      name: 'Error Strategy',
      path: '/frameworks/koa/advanced/production/error-strategy',
    },
  ],
};

export default Production;
