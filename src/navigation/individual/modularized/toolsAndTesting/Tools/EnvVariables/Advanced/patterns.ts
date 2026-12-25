import type { Subpage } from '@/types/navigation';

const Patterns: Subpage = {
  name: 'Patterns',
  subpages: [
    {
      name: 'Twelve-Factor Config',
      path: '/environment/advanced/patterns/twelve-factor-config',
    },
    {
      name: 'Runtime Injection',
      path: '/environment/advanced/patterns/runtime-injection',
    },
  ],
};

export default Patterns;
