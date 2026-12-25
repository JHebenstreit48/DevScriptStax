import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Client Certs',
      path: '/tools/api/insomnia/advanced/security/client-certs',
    },
    {
      name: 'Cookie Jar & CSRF',
      path: '/tools/api/insomnia/advanced/security/cookie-jar-csrf',
    },
  ],
};

export default Security;
