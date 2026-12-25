import type { Subpage } from '@/types/navigation';

const Configuration: Subpage = {
  name: 'Configuration',
  subpages: [
    {
      name: 'postcss.config',
      path: '/css/tools/postprocessors/postcss/basics/configuration/postcss-config',
    },
    {
      name: 'Browserslist & Env',
      path: '/css/tools/postprocessors/postcss/basics/configuration/browserslist-and-env',
    },
  ],
};

export default Configuration;
