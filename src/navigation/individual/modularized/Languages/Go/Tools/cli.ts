import type { Subpage } from '@/types/navigation';

const CLI: Subpage = {
  name: 'CLI',
  subpages: [
    {
      name: 'go run/build',
      path: '/go/tools/cli/run-build',
    },
    {
      name: 'go fmt/mod tidy',
      path: '/go/tools/cli/fmt-mod',
    },
  ],
};

export default CLI;
