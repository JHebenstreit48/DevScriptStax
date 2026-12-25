import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccessAndErrorLogs = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Observability/AccessAndErrorLogs'));
const MetricsAndExporters = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Observability/MetricsAndExporters'));
const TracingBasics = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Observability/TracingBasics'));
const BackupsAndRestore = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/Observability/BackupsAndRestore'));

const Observability: RouteObject[] = [
  {
    path: '/servers-general/advanced/observability/access-and-error-logs',
    element: <AccessAndErrorLogs />,
  },
  {
    path: '/servers-general/advanced/observability/metrics-and-exporters',
    element: <MetricsAndExporters />,
  },
  {
    path: '/servers-general/advanced/observability/tracing-basics',
    element: <TracingBasics />,
  },
  {
    path: '/servers-general/advanced/observability/backups-and-restore',
    element: <BackupsAndRestore />,
  },
];

export default Observability;
