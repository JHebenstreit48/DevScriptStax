import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ImagesBasics = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/basics/foundations/imagesBasics'));
const IntrinsicSizeAndAspectRatio = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/basics/foundations/intrinsicSizeAndAspectRatio'));

const Foundations: RouteObject[] = [
  {
    path: '/front-end/html/images/basics/foundations/images-basics',
    element: <ImagesBasics />,
  },
  {
    path: '/front-end/html/images/basics/foundations/intrinsic-size-and-aspect-ratio',
    element: <IntrinsicSizeAndAspectRatio />,
  },
];

export default Foundations;
