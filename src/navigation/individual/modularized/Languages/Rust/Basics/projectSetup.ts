import type { Subpage } from '@/types/navigation';

const ProjectSetup: Subpage = {
  name: 'Project Setup',
  subpages: [
    {
      name: 'Cargo & Crates',
      path: '/languages/rust/basics/project-setup/cargo-crates',
    },
    {
      name: 'Modules & Workspaces',
      path: '/languages/rust/basics/project-setup/modules-workspaces',
    },
  ],
};

export default ProjectSetup;
