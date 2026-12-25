import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SecurityBestPractices = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/SecurityAndHardening/SecurityBestPractices'));
const TLSSSLCertificates = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/SecurityAndHardening/TLSSSLCertificates'));
const RateLimitingAndFiltering = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/SecurityAndHardening/RateLimitingAndFiltering'));
const ModSecurity = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/SecurityAndHardening/ModSecurity'));

const SecurityAndHardening: RouteObject[] = [
  {
    path: '/apache/advanced/security-hardening/security-best-practices',
    element: <SecurityBestPractices />,
  },
  {
    path: '/apache/advanced/security-hardening/tls-ssl-certificates',
    element: <TLSSSLCertificates />,
  },
  {
    path: '/apache/advanced/security-hardening/rate-limiting-filtering',
    element: <RateLimitingAndFiltering />,
  },
  {
    path: '/apache/advanced/security-hardening/modsecurity-waf',
    element: <ModSecurity />,
  },
];

export default SecurityAndHardening;
