import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CaptionsAndTracks = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/Advanced/Topics/accessibilityAndMedia/captionsAndTracks'));

const AccessibilityAndMedia: RouteObject[] = [
  {
    path: '/front-end/html/advanced/topics/accessibility-and-media/captions-and-tracks',
    element: <CaptionsAndTracks />,
  },
];

export default AccessibilityAndMedia;
