import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CDNAndClientHints = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/advanced/delivery/cdnAndClientHints'));
const FormatFallbacks = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/advanced/delivery/formatFallbacks'));
const ResponsiveImages = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/advanced/delivery/responsiveImages'));
const ArtDirection = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/advanced/delivery/artDirection'));

const Delivery: RouteObject[] = [
  {
    path: '/front-end/html/images/advanced/delivery/cdn-and-client-hints',
    element: <CDNAndClientHints />,
  },
  {
    path: '/front-end/html/images/advanced/delivery/format-fallbacks',
    element: <FormatFallbacks />,
  },
  {
    path: '/front-end/html/images/advanced/delivery/responsive-images',
    element: <ResponsiveImages />,
  },
  {
    path: '/front-end/html/images/advanced/delivery/art-direction',
    element: <ArtDirection />,
  },
];

export default Delivery;
