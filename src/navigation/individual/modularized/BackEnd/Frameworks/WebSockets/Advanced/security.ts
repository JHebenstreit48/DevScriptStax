import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security & Optimization',
  subpages: [
    {
      name: 'Security Best Practices',
      path: '/frameworks/websockets/advanced/security/best-practices',
    },
    {
      name: 'Authentication',
      path: '/frameworks/websockets/advanced/security/authentication',
    },
    {
      name: 'Scaling with Load Balancers',
      path: '/frameworks/websockets/advanced/security/scaling',
    },
    {
      name: 'Error Handling & Reconnects',
      path: '/frameworks/websockets/advanced/security/error-handling',
    },
  ],
};

export default Security;
