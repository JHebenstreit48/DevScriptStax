import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'CORS',
      path: '/frameworks/koa/advanced/security/cors',
    },
    {
      name: 'Helmet',
      path: '/frameworks/koa/advanced/security/helmet',
    },
    {
      name: 'CSRF (koa-csrf)',
      path: '/frameworks/koa/advanced/security/csrf',
    },
  ],
};

export default Security;
