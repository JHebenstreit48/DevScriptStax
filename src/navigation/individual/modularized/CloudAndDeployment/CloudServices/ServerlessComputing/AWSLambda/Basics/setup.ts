import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'IAM & CLI',
      path: '/aws-lambda/basics/setup/iam-cli',
    },
    {
      name: 'First Function',
      path: '/aws-lambda/basics/setup/first-function',
    },
  ],
};

export default Setup;
