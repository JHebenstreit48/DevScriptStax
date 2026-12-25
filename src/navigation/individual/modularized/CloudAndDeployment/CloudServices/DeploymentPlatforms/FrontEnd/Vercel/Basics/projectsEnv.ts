import type { Subpage } from '@/types/navigation';

const ProjectsEnv: Subpage = {
  name: 'Projects & Env',
  subpages: [
    {
      name: 'Environments',
      path: '/vercel/basics/projects-env/environments',
    },
    {
      name: 'Env Vars (Vercel)',
      path: '/vercel/basics/projects-env/env-vars-vercel',
    },
  ],
};

export default ProjectsEnv;
