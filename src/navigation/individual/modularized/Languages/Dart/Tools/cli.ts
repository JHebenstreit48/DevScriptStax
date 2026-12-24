import type { Subpage } from '@/types/navigation';

const CLI: Subpage = {
  name: 'CLI',
  subpages: [
    {
      name: 'dart run',
      path: '/dart/tools/cli/dart-run',
    },
    {
      name: 'dart format',
      path: '/dart/tools/cli/dart-format',
    },
  ],
};

export default CLI;
