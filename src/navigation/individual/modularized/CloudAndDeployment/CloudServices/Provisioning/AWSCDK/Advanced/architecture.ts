import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'App Structure',
      path: '/aws-cdk/advanced/architecture/app-structure',
    },
    {
      name: 'Cross-Stack Refs',
      path: '/aws-cdk/advanced/architecture/cross-stack-refs',
    },
  ],
};

export default Architecture;
