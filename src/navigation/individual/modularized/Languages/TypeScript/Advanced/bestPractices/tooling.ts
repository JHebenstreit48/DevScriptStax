import type { Subpage } from '@/types/navigation';

const Tooling: Subpage = {
  name: 'Tooling/Config',
  subpages: [
    {
      name: 'Linting/Strict',
      path: '/typescript/advanced/best-practices/tooling/lintingstrict',
    },
    {
      name: 'Organization',
      path: '/typescript/advanced/best-practices/tooling/organization',
    },
  ],
};

export default Tooling;
