import type { Subpage } from '@/types/navigation';

const UtilitiesAndNavigation: Subpage = {
  name: 'Utilities & Navigation',
  subpages: [
    {
      name: 'Aliasing Elements & Requests',
      path: '/testing/e2e/cypress/aliasing',
    },
    {
      name: 'Waiting & Timeouts',
      path: '/testing/e2e/cypress/waiting',
    },
    {
      name: 'Debugging & Logging',
      path: '/testing/e2e/cypress/debugging',
    },
  ],
};

export default UtilitiesAndNavigation;
