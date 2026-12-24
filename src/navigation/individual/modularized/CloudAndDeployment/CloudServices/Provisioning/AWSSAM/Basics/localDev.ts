import type { Subpage } from '@/types/navigation';

const LocalDev: Subpage = {
  name: 'Local Dev',
  subpages: [
    {
      name: 'sam local',
      path: '/aws-sam/basics/local-dev/sam-local',
    },
    {
      name: 'Testing Locally',
      path: '/aws-sam/basics/local-dev/testing-locally',
    },
  ],
};

export default LocalDev;
