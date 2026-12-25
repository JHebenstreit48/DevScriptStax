import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StructuredData = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/seoAndMetadata/structuredData'));
const Internationalization = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/seoAndMetadata/internationalization'));

const SeoAndMetadata: RouteObject[] = [
  {
    path: '/front-end/html/advanced/topics/seo-and-metadata/structured-data',
    element: <StructuredData />,
  },
  {
    path: '/front-end/html/advanced/topics/seo-and-metadata/internationalization',
    element: <Internationalization />,
  },
];

export default SeoAndMetadata;
