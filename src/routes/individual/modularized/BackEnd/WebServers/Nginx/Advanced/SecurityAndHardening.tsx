import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TLSSSLCertificates = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/SecurityAndHardening/TLSSSLCertificates'));
const RateLimitingAndThrottling = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/SecurityAndHardening/RateLimitingAndThrottling'));
const HeadersAndHSTS = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/SecurityAndHardening/HeadersAndHSTS'));

const SecurityAndHardening: RouteObject[] = [
  {
    path: '/nginx/advanced/security-hardening/tls-ssl-certificates',
    element: <TLSSSLCertificates />,
  },
  {
    path: '/nginx/advanced/security-hardening/rate-limiting-throttling',
    element: <RateLimitingAndThrottling />,
  },
  {
    path: '/nginx/advanced/security-hardening/headers-hsts',
    element: <HeadersAndHSTS />,
  },
];

export default SecurityAndHardening;
