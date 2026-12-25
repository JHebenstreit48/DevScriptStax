import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PopularTools = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Postprocessors/foundations/basics/ecosystem/PopularTools'));
const CommunityAndResources = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Postprocessors/foundations/basics/ecosystem/CommunityAndResources'));

const Ecosystem: RouteObject[] = [
  {
    path: '/css/tools/postprocessors/basics/ecosystem/popular-tools',
    element: <PopularTools />,
  },
  {
    path: '/css/tools/postprocessors/basics/ecosystem/community-and-resources',
    element: <CommunityAndResources />,
  },
];

export default Ecosystem;
