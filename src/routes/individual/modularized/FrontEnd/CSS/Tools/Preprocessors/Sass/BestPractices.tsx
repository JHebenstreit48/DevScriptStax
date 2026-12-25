import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Optimization = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/advanced/bestPractices/Optimization'));
const Debugging = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/advanced/bestPractices/Debugging'));

const BestPractices: RouteObject[] = [
  {
    path: '/css/tools/preprocessors/sass/advanced/best-practices/optimization',
    element: <Optimization />,
  },
  {
    path: '/css/tools/preprocessors/sass/advanced/best-practices/debugging',
    element: <Debugging />,
  },
];

export default BestPractices;
