import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation',
  subpages: [
    {
      name: 'Scripts',
      path: '/tools/api/postman/advanced/automation/scripts',
    },
    {
      name: 'Pre & Tests',
      path: '/tools/api/postman/advanced/automation/pre-tests',
    },
  ],
};

export default Automation;
