import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Props & Patterns',
      path: '/aws-cdk/basics/authoring/props-patterns',
    },
    {
      name: 'Envs & Context',
      path: '/aws-cdk/basics/authoring/envs-context',
    },
  ],
};

export default Authoring;
