import { RouteObject } from 'react-router-dom';

import CLIAndAdmin from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Tools/CLIAndAdmin';
import BackupAndRestore from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Tools/BackupAndRestore';
import GUIClients from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Tools/GUIClients';

const Tools: RouteObject[] = [
  ...CLIAndAdmin,
  ...BackupAndRestore,
  ...GUIClients,
];

export default Tools;
