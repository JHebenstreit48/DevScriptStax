import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ModalsAPIAndOptions = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components/overlaysJS/modalsAPIAndOptions'));
const DropdownsAndTooltipsAPI = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components/overlaysJS/dropdownsAndTooltipsAPI'));

const OverlaysJS: RouteObject[] = [
  {
    path: '/frameworks/bootstrap/advanced/components/overlays-js/modals-api-and-options',
    element: <ModalsAPIAndOptions />,
  },
  {
    path: '/frameworks/bootstrap/advanced/components/overlays-js/dropdowns-and-tooltips-api',
    element: <DropdownsAndTooltipsAPI />,
  },
];

export default OverlaysJS;
