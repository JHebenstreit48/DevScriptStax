import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SchemaValidation = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/advanced/validationAndTypes/schemaValidation'));
const RuntimeGuards = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/advanced/validationAndTypes/runtimeGuards'));

const ValidationAndTypes: RouteObject[] = [
  {
    path: '/environment/advanced/validation-and-types/schema-validation',
    element: <SchemaValidation />,
  },
  {
    path: '/environment/advanced/validation-and-types/runtime-guards',
    element: <RuntimeGuards />,
  },
];

export default ValidationAndTypes;
