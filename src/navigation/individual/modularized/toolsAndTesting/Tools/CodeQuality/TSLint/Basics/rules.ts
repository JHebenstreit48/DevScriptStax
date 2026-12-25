import type { Subpage } from '@/types/navigation';

const Rules: Subpage = {
  name: 'Rules',
  subpages: [
    {
      name: 'Core Rules',
      path: '/tslint/basics/rules/core-rules',
    },
    {
      name: 'Severity & Options',
      path: '/tslint/basics/rules/severity-options',
    },
  ],
};

export default Rules;
