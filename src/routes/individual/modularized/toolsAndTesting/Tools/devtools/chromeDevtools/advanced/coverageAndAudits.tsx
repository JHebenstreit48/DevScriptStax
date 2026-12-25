import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CSSJSCoverage = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/coverageAndAudits/cssJSCoverage'));
const LighthouseIntegration = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/coverageAndAudits/lighthouseIntegration'));

const CoverageAndAudits: RouteObject[] = [
  {
    path: '/chrome-devtools/advanced/coverage-and-audits/css-js-coverage',
    element: <CSSJSCoverage />,
  },
  {
    path: '/chrome-devtools/advanced/coverage-and-audits/lighthouse-integration',
    element: <LighthouseIntegration />,
  },
];

export default CoverageAndAudits;
