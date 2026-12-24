import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'CORS (Express)',
      path: '/frameworks/express/advanced/security/cors',
    },
    {
      name: 'Helmet & Rate Limit',
      path: '/frameworks/express/advanced/security/helmet-rate-limit',
    },
    {
      name: 'CSRF (Cookies)',
      path: '/frameworks/express/advanced/security/csrf-cookies',
    },
  ],
};

export default Security;
