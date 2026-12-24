import type { Subpage } from '@/types/navigation';

const Running: Subpage = {
  name: 'Running',
  subpages: [
    {
      name: 'CLI & Config',
      path: '/testing/e2e/playwright/basics/running/cli-config',
    },
    {
      name: 'UI Mode & Headless',
      path: '/testing/e2e/playwright/basics/running/ui-mode-headless',
    },
  ],
};

export default Running;
