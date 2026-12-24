import type { Subpage } from '@/types/navigation';

const Production: Subpage = {
  name: 'Production',
  subpages: [
    {
      name: 'Trust Proxy',
      path: '/frameworks/express/advanced/production/trust-proxy',
    },
    {
      name: 'Prod Error Strategy',
      path: '/frameworks/express/advanced/production/prod-error-strategy',
    },
  ],
};

export default Production;
