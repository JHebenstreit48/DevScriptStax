import type { Subpage } from '@/types/navigation';

const ProxyLoadBalancing: Subpage = {
  name: 'Proxy & Load Balancing',
  subpages: [
    {
      name: 'Reverse Proxy Setup',
      path: '/nginx/advanced/proxy-load-balancing/reverse-proxy-setup',
    },
    {
      name: 'Load Balancing Strategies',
      path: '/nginx/advanced/proxy-load-balancing/load-balancing-strategies',
    },
    {
      name: 'SSL Termination',
      path: '/nginx/advanced/proxy-load-balancing/ssl-termination',
    },
    {
      name: 'WebSockets',
      path: '/nginx/advanced/proxy-load-balancing/websockets',
    },
  ],
};

export default ProxyLoadBalancing;
