import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Postprocessors/foundations/basics/fundamentals/Introduction'));
const PostVsPre = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Postprocessors/foundations/basics/fundamentals/PostVsPre'));

const Fundamentals: RouteObject[] = [
  {
    path: '/css/tools/postprocessors/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/css/tools/postprocessors/basics/fundamentals/post-vs-pre',
    element: <PostVsPre />,
  },
];

export default Fundamentals;
