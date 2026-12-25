import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BestPractices = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/SCSS/BestPractices/BestPractices'));
const StyleGuidelines = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/advanced/bestPractices/StyleGuidelines'));

const SCSSBestPractices: RouteObject[] = [
  {
    path: '/css/tools/preprocessors/scss/best-practices/best-practices',
    element: <BestPractices />,
  },
  {
    path: '/css/tools/preprocessors/sass/advanced/best-practices/style-guidelines',
    element: <StyleGuidelines />,
  },
];

export default SCSSBestPractices;