import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Mongostat = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/Tools/monitoring/mongostat'));
const Mongotop = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/Tools/monitoring/mongotop'));

const Monitoring: RouteObject[] = [
  {
    path: '/mongodb/tools/monitoring/mongostat',
    element: <Mongostat />,
  },
  {
    path: '/mongodb/tools/monitoring/mongotop',
    element: <Mongotop />,
  },
];

export default Monitoring;
