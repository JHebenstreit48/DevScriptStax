import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ControlDirectivesAndLoops = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/advanced/concepts/ControlDirectivesAndLoops'));
const OperatorsAndCalculations = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/advanced/concepts/OperatorsAndCalculations'));
const PartialsAndImports = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/basics/syntax/PartialsAndImports'));
const ExtendAndPlaceholder = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Sass/advanced/concepts/ExtendAndPlaceholder'));

const AdvancedConcepts: RouteObject[] = [
  {
    path: '/css/tools/preprocessors/sass/advanced/control-directives-loops',
    element: <ControlDirectivesAndLoops />,
  },
  {
    path: '/css/tools/preprocessors/sass/advanced/operators-calculations',
    element: <OperatorsAndCalculations />,
  },
  {
    path: '/css/tools/preprocessors/sass/syntax/partials-imports',
    element: <PartialsAndImports />,
  },
  {
    path: '/css/tools/preprocessors/sass/advanced/extend-placeholder',
    element: <ExtendAndPlaceholder />,
  },
];

export default AdvancedConcepts;
