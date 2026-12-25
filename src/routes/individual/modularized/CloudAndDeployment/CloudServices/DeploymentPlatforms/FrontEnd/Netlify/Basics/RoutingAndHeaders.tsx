import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RedirectsAndRewrites = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Basics/RoutingAndHeaders/RedirectsAndRewrites'));
const HeadersAndCORS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Basics/RoutingAndHeaders/HeadersAndCORS'));

const RoutingAndHeaders: RouteObject[] = [
  {
    path: '/cloud-services/deployment/front-end/netlify/basics/routing-headers/redirects-rewrites',
    element: <RedirectsAndRewrites />,
  },
  {
    path: '/cloud-services/deployment/front-end/netlify/basics/routing-headers/headers-cors',
    element: <HeadersAndCORS />,
  },
];

export default RoutingAndHeaders;
