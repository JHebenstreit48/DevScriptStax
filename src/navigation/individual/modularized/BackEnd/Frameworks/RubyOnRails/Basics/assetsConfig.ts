import type { Subpage } from '@/types/navigation';

const AssetsConfig: Subpage = {
  name: 'Assets & Config',
  subpages: [
    {
      name: 'Asset Pipeline / Importmap',
      path: '/frameworks/ruby-on-rails/basics/assets-config/asset-pipeline-importmap',
    },
    {
      name: 'Environments',
      path: '/frameworks/ruby-on-rails/basics/assets-config/environments',
    },
  ],
};

export default AssetsConfig;
