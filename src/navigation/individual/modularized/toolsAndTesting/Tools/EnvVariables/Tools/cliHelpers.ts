import type { Subpage } from '@/types/navigation';

const CLIHelpers: Subpage = {
  name: 'CLI Helpers',
  subpages: [
    {
      name: 'cross-env',
      path: '/environment/tools/cli-helpers/cross-env',
    },
    {
      name: 'env-cmd & direnv',
      path: '/environment/tools/cli-helpers/env-cmd-and-direnv',
    },
  ],
};

export default CLIHelpers;
