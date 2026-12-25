import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IntroToLoadBalancing = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Scalability/IntroToLoadBalancing'));
const LoadBalancerTypes = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Scalability/LoadBalancerTypes'));
const HorizontalVsVerticalScaling = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Scalability/HorizontalVsVerticalScaling'));
const HighAvailabilityPatterns = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Scalability/HighAvailabilityPatterns'));
const AutoScalingStrategies = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Scalability/AutoScalingStrategies'));

const Scalability: RouteObject[] = [
  {
    path: '/servers-general/advanced/scalability/intro-to-load-balancing',
    element: <IntroToLoadBalancing />,
  },
  {
    path: '/servers-general/advanced/scalability/load-balancer-types',
    element: <LoadBalancerTypes />,
  },
  {
    path: '/servers-general/advanced/scalability/horizontal-vs-vertical-scaling',
    element: <HorizontalVsVerticalScaling />,
  },
  {
    path: '/servers-general/advanced/scalability/high-availability-patterns',
    element: <HighAvailabilityPatterns />,
  },
  {
    path: '/servers-general/advanced/scalability/auto-scaling-strategies',
    element: <AutoScalingStrategies />,
  },
];

export default Scalability;
