import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ScopeAndLifetime = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/fixturesAndScope/scopeAndLifetime'));
const AutouseAndDynamic = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/fixturesAndScope/autouseAndDynamic'));

const FixturesAndScope: RouteObject[] = [
  {
    path: '/pytest/advanced/fixtures-and-scope/scope-and-lifetime',
    element: <ScopeAndLifetime />,
  },
  {
    path: '/pytest/advanced/fixtures-and-scope/autouse-and-dynamic',
    element: <AutouseAndDynamic />,
  },
];

export default FixturesAndScope;
