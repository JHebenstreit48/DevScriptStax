import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AutoprefixAndBrowserslist = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Postprocessors/foundations/basics/coreTasks/AutoprefixAndBrowserslist'));
const FeaturePolyfills = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Postprocessors/foundations/basics/coreTasks/FeaturePolyfills'));

const CoreTasks: RouteObject[] = [
  {
    path: '/css/tools/postprocessors/basics/core-tasks/autoprefix-and-browserslist',
    element: <AutoprefixAndBrowserslist />,
  },
  {
    path: '/css/tools/postprocessors/basics/core-tasks/feature-polyfills',
    element: <FeaturePolyfills />,
  },
];

export default CoreTasks;
