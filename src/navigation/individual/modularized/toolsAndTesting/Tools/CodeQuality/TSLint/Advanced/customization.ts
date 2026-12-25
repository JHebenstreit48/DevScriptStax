import type { Subpage } from '@/types/navigation';

const Customization: Subpage = {
  name: 'Customization',
  subpages: [
    {
      name: 'Custom Rules',
      path: '/tslint/advanced/customization/custom-rules',
    },
    {
      name: 'Rule Sets & Extends',
      path: '/tslint/advanced/customization/rule-sets-extends',
    },
  ],
};

export default Customization;
