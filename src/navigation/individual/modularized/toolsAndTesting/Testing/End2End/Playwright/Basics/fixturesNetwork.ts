import type { Subpage } from '@/types/navigation';

const FixturesNetwork: Subpage = {
  name: 'Fixtures & Network',
  subpages: [
    {
      name: 'Fixtures',
      path: '/testing/e2e/playwright/basics/fixtures-network/fixtures',
    },
    {
      name: 'API Mocking',
      path: '/testing/e2e/playwright/basics/fixtures-network/api-mocking',
    },
  ],
};

export default FixturesNetwork;
