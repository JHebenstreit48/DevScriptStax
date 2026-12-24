import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'OAuth Flows',
      path: '/tools/api/postman/advanced/security/oauth-flows',
    },
    {
      name: 'Certificates',
      path: '/tools/api/postman/advanced/security/certificates',
    },
  ],
};

export default Security;
