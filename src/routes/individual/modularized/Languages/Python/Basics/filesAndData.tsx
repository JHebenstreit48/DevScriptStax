import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FileHandling = lazy(() => import('@/pages/mainTabs/Languages/Python/Basics/filesAndData/fileHandling'));
const CSVAndJSON = lazy(() => import('@/pages/mainTabs/Languages/Python/Basics/filesAndData/csvAndJSON'));

const FilesAndData: RouteObject[] = [
  {
    path: '/languages/python/basics/files-and-data/file-handling',
    element: <FileHandling />,
  },
  {
    path: '/languages/python/basics/files-and-data/csv-and-json',
    element: <CSVAndJSON />,
  },
];

export default FilesAndData;
