import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ExportImport = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/Tools/dataMoveBackup/exportImport'));
const BackupRestore = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/Tools/dataMoveBackup/backupRestore'));

const DataMoveBackup: RouteObject[] = [
  {
    path: '/mongodb/tools/data-move-backup/export-import',
    element: <ExportImport />,
  },
  {
    path: '/mongodb/tools/data-move-backup/backup-restore',
    element: <BackupRestore />,
  },
];

export default DataMoveBackup;
