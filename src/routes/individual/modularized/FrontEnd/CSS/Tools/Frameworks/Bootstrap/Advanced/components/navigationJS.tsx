import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const NavbarCollapseAndEvents = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components/navigationJS/navbarCollapseAndEvents'));
const TabsAndPillsJS = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components/navigationJS/tabsAndPillsJS'));

const NavigationJS: RouteObject[] = [
  {
    path: '/frameworks/bootstrap/advanced/components/navigation-js/navbar-collapse-and-events',
    element: <NavbarCollapseAndEvents />,
  },
  {
    path: '/frameworks/bootstrap/advanced/components/navigation-js/tabs-and-pills-js',
    element: <TabsAndPillsJS />,
  },
];

export default NavigationJS;
