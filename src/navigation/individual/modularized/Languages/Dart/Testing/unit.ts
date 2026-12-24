import type { Subpage } from '@/types/navigation';

const Unit: Subpage = {
  name: 'Unit',
  subpages: [
    {
      name: 'package:test',
      path: '/dart/testing/unit/package-test',
    },
    {
      name: 'Matchers',
      path: '/dart/testing/unit/matchers',
    },
  ],
};

export default Unit;
