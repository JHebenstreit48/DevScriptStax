import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Rails = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/advanced/frameworks/rails'));
const RspecRailsHelpers = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/advanced/frameworks/rspecRailsHelpers'));

const Frameworks: RouteObject[] = [
  {
    path: '/testing/unit/rspec/advanced/frameworks/rails',
    element: <Rails />,
  },
  {
    path: '/testing/unit/rspec/advanced/frameworks/rspec-rails-helpers',
    element: <RspecRailsHelpers />,
  },
];

export default Frameworks;
