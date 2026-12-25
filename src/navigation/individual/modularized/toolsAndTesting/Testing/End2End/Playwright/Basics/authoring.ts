import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Locators & Selectors',
      path: '/testing/e2e/playwright/basics/authoring/selectors',
    },
    {
      name: 'UI Interactions',
      path: '/testing/e2e/playwright/basics/authoring/ui-interactions',
    },
  ],
};

export default Authoring;
