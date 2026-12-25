import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SSLTLSAndHTTPS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/SecurityAndNetworking/SSLTLSAndHTTPS'));
const FirewallRules = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/SecurityAndNetworking/FirewallRules'));
const PrivateNetworking = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/SecurityAndNetworking/PrivateNetworking'));
const FirewallAndPrivate = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/SecurityAndNetworking/firewallAndPrivate'));

const SecurityAndNetworking: RouteObject[] = [
  {
    path: '/render/advanced/security-networking/ssl-tls-https',
    element: <SSLTLSAndHTTPS />,
  },
  {
    path: '/render/advanced/security-networking/firewall',
    element: <FirewallRules />,
  },
  {
    path: '/render/advanced/security-networking/private-networking',
    element: <PrivateNetworking />,
  },
  {
    path: '/render/advanced/security-networking/firewall-and-private',
    element: <FirewallAndPrivate />,
  },
];

export default SecurityAndNetworking;
