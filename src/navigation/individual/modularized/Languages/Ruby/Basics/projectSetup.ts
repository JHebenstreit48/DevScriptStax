import type { Subpage } from '@/types/navigation';

const ProjectSetup: Subpage = {
  name: 'Project Setup',
  subpages: [
    {
      name: 'rbenv/RVM & Gems',
      path: '/languages/ruby/basics/project-setup/rbenv-rvm-gems',
    },
    {
      name: 'Bundler & Gemfile',
      path: '/languages/ruby/basics/project-setup/bundler-gemfile',
    },
  ],
};

export default ProjectSetup;
