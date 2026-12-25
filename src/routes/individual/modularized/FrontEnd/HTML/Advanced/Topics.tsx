import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Features = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/modernHTMLAndDelivery/Features'));
const WebAccessibility = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/accessibilityAndMedia/WebAccessibility'));
const SEOBestPractices = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/seoAndMetadata/SEO'));
const TemplatesAndSlots = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/modernHTMLAndDelivery/TemplatesAndSlots'));
const ResourceHintsAndPreloading = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/modernHTMLAndDelivery/ResourceHintsAndPreloading'));
const SecurityAndLinking = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/modernHTMLAndDelivery/SecurityAndLink'));
const SocialMetadata = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/seoAndMetadata/SocialMetadata'));

import AccessibilityAndMedia from '@/routes/individual/modularized/FrontEnd/HTML/Advanced/Topics/accessibilityAndMedia';
import SeoAndMetadata from '@/routes/individual/modularized/FrontEnd/HTML/Advanced/Topics/seoAndMetadata';

const Topics: RouteObject[] = [
  {
    path: '/front-end/html/advanced/topics/modern-html-and-delivery/html5-features',
    element: <Features />,
  },
  {
    path: '/front-end/html/advanced/topics/accessibility-and-media/accessibility',
    element: <WebAccessibility />,
  },
  {
    path: '/front-end/html/advanced/topics/seo-and-metadata/seo-best-practices',
    element: <SEOBestPractices />,
  },
  {
    path: '/front-end/html/advanced/topics/modern-html-and-delivery/templates-and-slots',
    element: <TemplatesAndSlots />,
  },
  {
    path: '/front-end/html/advanced/topics/modern-html-and-delivery/resource-hints-and-preloading',
    element: <ResourceHintsAndPreloading />,
  },
  {
    path: '/front-end/html/advanced/topics/modern-html-and-delivery/security-and-linking',
    element: <SecurityAndLinking />,
  },
  {
    path: '/front-end/html/advanced/topics/seo-and-metadata/social-metadata',
    element: <SocialMetadata />,
  },
  ...AccessibilityAndMedia,
  ...SeoAndMetadata,
];

export default Topics;
