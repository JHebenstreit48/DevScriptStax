import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Overview = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/Firebase/Basics/Storage/Overview'));
const UploadingAndDownloadingFiles = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/Firebase/Basics/Storage/UploadingAndDownloadingFiles'));
const SecurityRulesAndAccessControl = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/Firebase/Basics/Storage/SecurityRulesAndAccessControl'));
const ManagingStorageCosts = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/Firebase/Basics/Storage/ManagingStorageCosts'));
const AuditingAndFileCounts = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/Firebase/Basics/Storage/AuditingAndFileCounts'));

const Storage: RouteObject[] = [
  {
    path: '/firebase/basics/storage/introduction',
    element: <Overview />,
  },
  {
    path: '/firebase/basics/storage/upload-download',
    element: <UploadingAndDownloadingFiles />,
  },
  {
    path: '/firebase/basics/storage/security',
    element: <SecurityRulesAndAccessControl />,
  },
  {
    path: '/firebase/basics/storage/costs',
    element: <ManagingStorageCosts />,
  },
  {
    path: '/firebase/basics/storage/auditing-counts',
    element: <AuditingAndFileCounts />,
  }
];

export default Storage;