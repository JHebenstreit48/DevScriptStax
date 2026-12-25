import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Functions & Events',
      path: '/aws-sam/basics/authoring/functions-events',
    },
    {
      name: 'Policies & Roles',
      path: '/aws-sam/basics/authoring/policies-roles',
    },
  ],
};

export default Authoring;
