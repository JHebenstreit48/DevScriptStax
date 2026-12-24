import type { Subpage } from '@/types/navigation';

const Protection: Subpage = {
  name: 'Client-Side Protection',
  subpages: [
    {
      name: 'Content Security Policy (CSP)',
      path: '/javascript/security/protection/csp',
    },
    {
      name: 'CORS and SameSite Cookies',
      path: '/javascript/security/protection/corssamesite',
    },
  ],
};

export default Protection;
