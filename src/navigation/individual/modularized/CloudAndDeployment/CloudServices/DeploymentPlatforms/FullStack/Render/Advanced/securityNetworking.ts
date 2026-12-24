import type { Subpage } from '@/types/navigation';

const SecurityNetworking: Subpage = {
  name: 'Security & Networking',
  subpages: [
    {
      name: 'SSL/TLS & HTTPS',
      path: '/render/advanced/security-networking/ssl-tls-https',
    },
    {
      name: 'Firewall & Private Networking',
      path: '/render/advanced/security-networking/firewall-and-private',
    },
  ],
};

export default SecurityNetworking;
