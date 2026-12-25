import type { Subpage } from '@/types/navigation';

const Errors: Subpage = {
  name: 'Errors',
  subpages: [
    {
      name: 'Basics & Wrapping',
      path: '/go/advanced/errors/basics-wrapping',
    },
    {
      name: 'Sentinel vs Is/As',
      path: '/go/advanced/errors/sentinel-is-as',
    },
  ],
};

export default Errors;
