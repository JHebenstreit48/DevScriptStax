import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ReverseProxySetup = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/ProxyAndLoadBalancing/ReverseProxySetup'));
const LoadBalancingStrategies = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/ProxyAndLoadBalancing/LoadBalancingStrategies'));
const SSLTermination = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/ProxyAndLoadBalancing/SSLTermination'));
const WebSockets = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/ProxyAndLoadBalancing/WebSockets'));

const ProxyAndLoadBalancing: RouteObject[] = [
  {
    path: '/nginx/advanced/proxy-load-balancing/reverse-proxy-setup',
    element: <ReverseProxySetup />,
  },
  {
    path: '/nginx/advanced/proxy-load-balancing/load-balancing-strategies',
    element: <LoadBalancingStrategies />,
  },
  {
    path: '/nginx/advanced/proxy-load-balancing/ssl-termination',
    element: <SSLTermination />,
  },
  {
    path: '/nginx/advanced/proxy-load-balancing/websockets',
    element: <WebSockets />,
  },
];

export default ProxyAndLoadBalancing;
