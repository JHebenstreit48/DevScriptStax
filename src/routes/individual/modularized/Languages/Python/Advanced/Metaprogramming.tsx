import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DecoratorsAndDescriptors = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Metaprogramming/DecoratorsAndDescriptors'));
const Metaclasses = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Metaprogramming/Metaclasses'));

const Metaprogramming: RouteObject[] = [
  {
    path: '/languages/python/advanced/metaprogramming/decorators-and-descriptors',
    element: <DecoratorsAndDescriptors />,
  },
  {
    path: '/languages/python/advanced/metaprogramming/metaclasses',
    element: <Metaclasses />,
  },
];

export default Metaprogramming;
