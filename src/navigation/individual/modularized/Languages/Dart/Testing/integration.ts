import type { Subpage } from '@/types/navigation';

const Integration: Subpage = {
  name: 'Integration',
  subpages: [
    {
      name: 'HTTP Mocking',
      path: '/dart/testing/integration/http-mocking',
    },
    {
      name: 'File I/O',
      path: '/dart/testing/integration/file-io',
    },
  ],
};

export default Integration;
