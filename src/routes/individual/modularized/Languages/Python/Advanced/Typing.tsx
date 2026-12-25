import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const GenericsAndProtocols = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Typing/GenericsAndProtocols'));
const TypeNarrowingAndTypedDict = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Typing/TypeNarrowingAndTypedDict'));

const Typing: RouteObject[] = [
  {
    path: '/languages/python/advanced/typing/generics-and-protocols',
    element: <GenericsAndProtocols />,
  },
  {
    path: '/languages/python/advanced/typing/narrowing-and-typeddict',
    element: <TypeNarrowingAndTypedDict />,
  },
];

export default Typing;
