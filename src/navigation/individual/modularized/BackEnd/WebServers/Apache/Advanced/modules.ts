import type { Subpage } from '@/types/navigation';

const Modules: Subpage = {
  name: 'Modules',
  subpages: [
    {
      name: 'Module System',
      path: '/apache/advanced/modules/module-system',
    },
    {
      name: 'Common Modules',
      path: '/apache/advanced/modules/common-modules',
    },
    {
      name: 'Enable & Disable Modules',
      path: '/apache/advanced/modules/enable-disable-modules',
    },
    {
      name: 'Custom Modules',
      path: '/apache/advanced/modules/custom-modules',
    },
  ],
};

export default Modules;
