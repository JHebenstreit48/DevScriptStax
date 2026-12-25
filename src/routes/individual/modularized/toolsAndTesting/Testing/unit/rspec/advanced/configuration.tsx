import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RSpecConfigure = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/advanced/configuration/rspecConfigure'));
const CustomFormatters = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/advanced/configuration/customFormatters'));

const Configuration: RouteObject[] = [
  {
    path: '/testing/unit/rspec/advanced/configuration/rspec-configure',
    element: <RSpecConfigure />,
  },
  {
    path: '/testing/unit/rspec/advanced/configuration/custom-formatters',
    element: <CustomFormatters />,
  },
];

export default Configuration;
