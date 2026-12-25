import type { Subpage } from '@/types/navigation';

const Customization: Subpage = {
  name: 'Customization',
  subpages: [
    {
      name: 'Custom Rules',
      path: '/eslint/advanced/customization/custom-rules',
    },
    {
      name: 'Shareable Configs',
      path: '/eslint/advanced/customization/shareable-configs',
    },
  ],
};

export default Customization;
