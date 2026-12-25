import type { Subpage } from '@/types/navigation';

const BuildsConfig: Subpage = {
  name: 'Builds & Config',
  subpages: [
    {
      name: 'vercel.json',
      path: '/vercel/basics/builds-config/vercel-json',
    },
    {
      name: 'Framework Presets',
      path: '/vercel/basics/builds-config/framework-presets',
    },
  ],
};

export default BuildsConfig;
