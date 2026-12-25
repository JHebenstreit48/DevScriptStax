import type { Subpage } from '@/types/navigation';

const CircleCiSetup: Subpage = {
  name: 'CircleCI Setup',
  subpages: [
    {
      name: 'Installing & Setting Up CircleCI',
      path: '/ci-cd/circle-ci/basics/circle-ci-setup/setup',
    },
    {
      name: 'Configuring a .circleci/config.yml',
      path: '/ci-cd/circle-ci/basics/circle-ci-setup/config',
    },
  ],
};

export default CircleCiSetup;
