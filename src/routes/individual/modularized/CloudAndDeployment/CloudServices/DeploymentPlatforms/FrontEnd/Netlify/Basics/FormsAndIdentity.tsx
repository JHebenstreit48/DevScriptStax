import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FormsBasics = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Basics/FormsAndIdentity/FormsBasics'));
const IdentityBasics = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Basics/FormsAndIdentity/IdentityBasics'));

const FormsAndIdentity: RouteObject[] = [
  {
    path: '/cloud-services/deployment/front-end/netlify/basics/forms-identity/forms-basics',
    element: <FormsBasics />,
  },
  {
    path: '/cloud-services/deployment/front-end/netlify/basics/forms-identity/identity-basics',
    element: <IdentityBasics />,
  },
];

export default FormsAndIdentity;
