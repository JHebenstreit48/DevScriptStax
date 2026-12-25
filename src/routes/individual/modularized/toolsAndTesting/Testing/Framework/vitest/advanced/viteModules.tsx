import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ViteConfig = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/viteModules/viteConfig'));
const AliasesESM = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/viteModules/aliasesESM'));

const ViteModules: RouteObject[] = [
  {
    path: '/testing/framework/vitest/advanced/vite-modules/vite-config',
    element: <ViteConfig />,
  },
  {
    path: '/testing/framework/vitest/advanced/vite-modules/aliases-esm',
    element: <AliasesESM />,
  },
];

export default ViteModules;
