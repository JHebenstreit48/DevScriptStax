import type { Subpage } from '@/types/navigation';

const Loading: Subpage = {
  name: 'Loading',
  subpages: [
    {
      name: 'OS & Shell',
      path: '/environment/basics/loading/os-and-shell',
    },
    {
      name: '.env Files',
      path: '/environment/basics/loading/dotenv-files',
    },
  ],
};

export default Loading;
