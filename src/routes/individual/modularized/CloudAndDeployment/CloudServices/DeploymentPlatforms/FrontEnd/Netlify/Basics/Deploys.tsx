import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DeployPreviewsAndBranches = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Basics/Deploys/DeployPreviewsAndBranches'));
const RollbacksAndLocks = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Basics/Deploys/RollbacksAndLocks'));

const Deploys: RouteObject[] = [
  {
    path: '/cloud-services/deployment/front-end/netlify/basics/deploys/previews-branches',
    element: <DeployPreviewsAndBranches />,
  },
  {
    path: '/cloud-services/deployment/front-end/netlify/basics/deploys/rollbacks-locks',
    element: <RollbacksAndLocks />,
  },
];

export default Deploys;
