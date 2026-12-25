import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CodePipelineAndCodeDeploy = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/deployment/codepipelineAndCodeDeploy'));
const ElasticBeanstalk = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/deployment/elasticBeanstalk'));

const Deployment: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/deployment/codepipeline-and-codedeploy',
    element: <CodePipelineAndCodeDeploy />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/deployment/elastic-beanstalk',
    element: <ElasticBeanstalk />,
  },
];

export default Deployment;
