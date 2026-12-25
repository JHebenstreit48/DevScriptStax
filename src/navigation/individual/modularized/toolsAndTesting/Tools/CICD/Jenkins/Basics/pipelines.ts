import type { Subpage } from '@/types/navigation';

const Pipelines: Subpage = {
  name: 'Pipelines',
  subpages: [
    {
      name: 'Understanding Pipelines',
      path: '/ci-cd/jenkins/basics/pipelines/overview',
    },
    {
      name: 'Jenkinsfile Basics',
      path: '/ci-cd/jenkins/basics/pipelines/jenkinsfile',
    },
    {
      name: 'Creating Pipelines',
      path: '/ci-cd/jenkins/basics/pipelines/create',
    },
    {
      name: 'Running Tests in Jenkins',
      path: '/ci-cd/jenkins/basics/pipelines/testing',
    },
    {
      name: 'Deploying Applications',
      path: '/ci-cd/jenkins/basics/pipelines/deployment',
    },
    {
      name: 'Automating Builds & Releases',
      path: '/ci-cd/jenkins/basics/pipelines/automation',
    },
  ],
};

export default Pipelines;
