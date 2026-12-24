import type { Subpage } from '@/types/navigation';

const Testify: Subpage = {
  name: 'Testify',
  subpages: [
    {
      name: 'Assertions',
      path: '/go/testing/testify/assertions',
    },
    {
      name: 'Mocks & Suites',
      path: '/go/testing/testify/mocks-suites',
    },
  ],
};

export default Testify;
