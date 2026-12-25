import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FileFormat = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/storageAndJournaling/fileFormat'));
const JournalsAndWAL = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/storageAndJournaling/journalsAndWAL'));
const TransactionsAndLocking = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/storageAndJournaling/transactionsAndLocking'));

const StorageAndJournaling: RouteObject[] = [
  {
    path: '/sqlite/advanced/storage-and-journaling/file-format',
    element: <FileFormat />,
  },
  {
    path: '/sqlite/advanced/storage-and-journaling/journals-and-wal',
    element: <JournalsAndWAL />,
  },
  {
    path: '/sqlite/advanced/storage-and-journaling/transactions-and-locking',
    element: <TransactionsAndLocking />,
  },
];

export default StorageAndJournaling;
