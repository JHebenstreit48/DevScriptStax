import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment & CI/CD',
  subpages: [
    {
      name: 'CodePipeline & CodeDeploy',
      path: '/cloud-providers/hyperscalers/aws/advanced/deployment/codepipeline-and-codedeploy',
    },
    {
      name: 'Elastic Beanstalk',
      path: '/cloud-providers/hyperscalers/aws/advanced/deployment/elastic-beanstalk',
    },
  ],
};

export default Deployment;
