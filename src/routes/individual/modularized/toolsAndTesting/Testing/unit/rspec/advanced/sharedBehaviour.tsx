import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SharedExamples = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/advanced/sharedBehaviour/sharedExamples'));
const SharedContexts = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/advanced/sharedBehaviour/sharedContexts'));

const SharedBehaviour: RouteObject[] = [
  {
    path: '/testing/unit/rspec/advanced/shared-behaviour/shared-examples',
    element: <SharedExamples />,
  },
  {
    path: '/testing/unit/rspec/advanced/shared-behaviour/shared-contexts',
    element: <SharedContexts />,
  },
];

export default SharedBehaviour;
