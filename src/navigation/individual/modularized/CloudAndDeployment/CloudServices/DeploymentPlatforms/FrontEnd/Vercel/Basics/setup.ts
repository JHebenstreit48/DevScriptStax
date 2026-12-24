import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Create Account',
      path: '/vercel/basics/setup/create-account',
    },
    {
      name: 'Connect Repo & Deploy',
      path: '/vercel/basics/setup/connect-repo-deploy',
    },
  ],
};

export default Setup;
