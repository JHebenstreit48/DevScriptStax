import type { Subpage } from '@/types/navigation';

const Projects: Subpage = {
  name: 'Projects',
  subpages: [
    {
      name: 'serverless.yml',
      path: '/serverless-framework/basics/projects/serverless-yml',
    },
    {
      name: 'Stages & Params',
      path: '/serverless-framework/basics/projects/stages-params',
    },
  ],
};

export default Projects;
