import type { Subpage } from '@/types/navigation';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    {
      name: 'Assertions',
      path: '/aws-cdk/advanced/testing/assertions',
    },
    {
      name: 'Snapshot Tests',
      path: '/aws-cdk/advanced/testing/snapshot-tests',
    },
  ],
};

export default Testing;
