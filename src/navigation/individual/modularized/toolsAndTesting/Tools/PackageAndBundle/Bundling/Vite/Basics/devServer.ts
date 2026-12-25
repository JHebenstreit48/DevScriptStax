import type { Subpage } from '@/types/navigation';

const DevServer: Subpage = {
  name: 'Dev Server',
  subpages: [
    {
      name: 'Scripts & HMR',
      path: '/vite/basics/dev-server/scripts-and-hmr',
    },
    {
      name: 'Proxy & CORS',
      path: '/vite/basics/dev-server/proxy-and-cors',
    },
  ],
};

export default DevServer;
