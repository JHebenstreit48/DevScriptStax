import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Reporters = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/reportersPatterns/reporters'));
const BestPractices = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/reportersPatterns/bestPractices'));

const ReportersPatterns: RouteObject[] = [
  {
    path: '/testing/framework/mocha/advanced/reporters-patterns/reporters',
    element: <Reporters />,
  },
  {
    path: '/testing/framework/mocha/advanced/reporters-patterns/best-practices',
    element: <BestPractices />,
  },
];

export default ReportersPatterns;
