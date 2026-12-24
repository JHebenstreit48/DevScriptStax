import type { Subpage } from '@/types/navigation';

const Matchers: Subpage = {
  name: 'Matchers',
  subpages: [
    {
      name: 'Built-in Matchers',
      path: '/testing/unit/rspec/basics/matchers/built-in',
    },
    {
      name: 'Custom Matchers',
      path: '/testing/unit/rspec/basics/matchers/custom',
    },
  ],
};

export default Matchers;
