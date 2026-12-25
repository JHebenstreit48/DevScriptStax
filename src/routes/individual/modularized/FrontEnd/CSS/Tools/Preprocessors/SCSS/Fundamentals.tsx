import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IntroAndDifferences = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/SCSS/Fundamentals/IntroAndDifferences'));
const SyntaxVsSass = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/basics/syntax/SyntaxVsSass'));
const WhySCSS = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/SCSS/Fundamentals/WhySCSS'));

const Fundamentals: RouteObject[] = [
  {
    path: '/css/tools/preprocessors/scss/fundamentals/intro-differences',
    element: <IntroAndDifferences />,
  },
  {
    path: '/css/tools/preprocessors/sass/syntax/scss-vs-sass',
    element: <SyntaxVsSass />,
  },
  {
    path: '/css/tools/preprocessors/scss/fundamentals/why-scss',
    element: <WhySCSS />,
  },
];

export default Fundamentals;
