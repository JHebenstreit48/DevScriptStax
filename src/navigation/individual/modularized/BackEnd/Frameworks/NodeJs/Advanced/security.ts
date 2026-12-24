import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Crypto Basics',
      path: '/frameworks/nodejs/advanced/security/crypto-basics',
    },
    {
      name: 'HTTPS/TLS Server',
      path: '/frameworks/nodejs/advanced/security/https-tls-server',
    },
  ],
};

export default Security;
