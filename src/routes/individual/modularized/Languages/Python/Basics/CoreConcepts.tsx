import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VariablesAndTypes = lazy(() => import('@/pages/mainTabs/Languages/Python/Basics/CoreConcepts/VariablesAndTypes'));
const FunctionsAndModules = lazy(() => import('@/pages/mainTabs/Languages/Python/Basics/CoreConcepts/FunctionsAndModules'));
const OOP = lazy(() => import('@/pages/mainTabs/Languages/Python/Basics/CoreConcepts/OOP'));

const CoreConcepts: RouteObject[] = [
  {
    path: '/languages/python/basics/core-concepts/variables-and-types',
    element: <VariablesAndTypes />,
  },
  {
    path: '/languages/python/basics/core-concepts/functions-and-modules',
    element: <FunctionsAndModules />,
  },
  {
    path: '/languages/python/basics/core-concepts/oop',
    element: <OOP />,
  },
];

export default CoreConcepts;
