import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'describe & context',
      path: '/testing/unit/rspec/basics/authoring/describe-context',
    },
    {
      name: 'let & subject',
      path: '/testing/unit/rspec/basics/authoring/let-subject',
    },
    {
      name: 'before & after Hooks',
      path: '/testing/unit/rspec/basics/authoring/before-after-hooks',
    },
  ],
};

export default Authoring;
