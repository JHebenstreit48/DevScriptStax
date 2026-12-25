import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TestBlockStructure = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/End2End/Cypress/Basics/Syntax/TestBlockStructure'));
const SelectorStrategies = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/End2End/Cypress/Basics/Syntax/SelectorStrategies'));
const Assertions = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/End2End/Cypress/Basics/Syntax/Assertions'));
const CommandsAndChaining = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/End2End/Cypress/Basics/Syntax/CommandsAndChaining'));
const HooksAndLifecycle = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/End2End/Cypress/Basics/Syntax/HooksAndLifecycle'));
const CommandsQuerying = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/End2End/Cypress/Basics/Syntax/commandsQuerying'));

const Syntax: RouteObject[] = [
  {
    path: '/e2e/cypress/basics/syntax/test-blocks',
    element: <TestBlockStructure />,
  },
  {
    path: '/e2e/cypress/basics/syntax/selector-strategies',
    element: <SelectorStrategies />,
  },
  {
    path: '/e2e/cypress/basics/syntax/assertions',
    element: <Assertions />,
  },
  {
    path: '/testing/e2e/cypress/syntax/commands-chaining',
    element: <CommandsAndChaining />,
  },
  {
    path: '/e2e/cypress/basics/syntax/hooks-lifecycle',
    element: <HooksAndLifecycle />,
  },
  {
    path: '/e2e/cypress/basics/syntax/commands-querying',
    element: <CommandsQuerying />,
  },
];

export default Syntax;
