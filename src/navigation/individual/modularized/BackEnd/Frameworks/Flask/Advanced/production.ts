import type { Subpage } from '@/types/navigation';

const Production: Subpage = {
  name: 'Production',
  subpages: [
    {
      name: 'Proxy Fix',
      path: '/frameworks/flask/advanced/production/proxy-fix',
    },
    {
      name: 'Error Strategy',
      path: '/frameworks/flask/advanced/production/error-strategy',
    },
  ],
};

export default Production;
