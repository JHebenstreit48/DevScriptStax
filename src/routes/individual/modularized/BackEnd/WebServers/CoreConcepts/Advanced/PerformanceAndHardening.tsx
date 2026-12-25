import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const WorkersThreadsAndConcurrency = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/PerformanceAndHardening/WorkersThreadsAndConcurrency'));
const CachingAndCompression = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/PerformanceAndHardening/CachingAndCompression'));
const TLSCertificatesManagement = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/PerformanceAndHardening/TLSCertificatesManagement'));
const LeastPrivilegeAndOSHardening = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/PerformanceAndHardening/LeastPrivilegeAndOSHardening'));
const SecretsAndEnvironmentConfig = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Advanced/PerformanceAndHardening/SecretsAndEnvironmentConfig'));

const PerformanceAndHardening: RouteObject[] = [
  {
    path: '/servers-general/advanced/performance-hardening/workers-threads-concurrency',
    element: <WorkersThreadsAndConcurrency />,
  },
  {
    path: '/servers-general/advanced/performance-hardening/caching-and-compression',
    element: <CachingAndCompression />,
  },
  {
    path: '/servers-general/advanced/performance-hardening/tls-certificates-management',
    element: <TLSCertificatesManagement />,
  },
  {
    path: '/servers-general/advanced/performance-hardening/least-privilege-os-hardening',
    element: <LeastPrivilegeAndOSHardening />,
  },
  {
    path: '/servers-general/advanced/performance-hardening/secrets-and-env-config',
    element: <SecretsAndEnvironmentConfig />,
  },
];

export default PerformanceAndHardening;
