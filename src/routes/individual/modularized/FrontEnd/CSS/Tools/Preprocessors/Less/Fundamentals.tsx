import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/basics/fundamentals/Introduction'));
const SyntaxAndBasics = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/basics/fundamentals/SyntaxAndBasics'));
const VariablesAndNesting = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/basics/coreFeatures/VariablesAndNesting'));
const MixinsAndFunctions = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/basics/coreFeatures/MixinsAndFunctions'));

const Fundamentals: RouteObject[] = [
  {
    path: '/css/tools/preprocessors/less/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/css/tools/preprocessors/less/fundamentals/syntax-basics',
    element: <SyntaxAndBasics />,
  },
  {
    path: '/css/tools/preprocessors/less/core-features/variables-nesting',
    element: <VariablesAndNesting />,
  },
  {
    path: '/css/tools/preprocessors/less/core-features/mixins-functions',
    element: <MixinsAndFunctions />,
  },
];

export default Fundamentals;
