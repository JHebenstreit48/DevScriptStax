import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/basics/fundamentals/Introduction'));
const VariablesAndNesting = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/basics/fundamentals/VariablesAndNesting'));
const MixinsAndFunctions = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/basics/fundamentals/MixinsAndFunctions'));

const Fundamentals: RouteObject[] = [
  {
    path: '/css/tools/preprocessors/sass/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/css/tools/preprocessors/sass/fundamentals/variables-nesting',
    element: <VariablesAndNesting />,
  },
  {
    path: '/css/tools/preprocessors/sass/fundamentals/mixins-functions',
    element: <MixinsAndFunctions />,
  },
];

export default Fundamentals;
