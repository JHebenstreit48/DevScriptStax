import { RouteObject } from 'react-router-dom';

import AdvancedSQL from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Advanced/AdvancedSQL';
import ViewsAndMaterializedViews from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Advanced/ViewsAndMaterializedViews';
import JSONJSONB from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Advanced/JSONJSONB';
import ExtensionsAndFDW from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Advanced/ExtensionsAndFDW';

const Advanced: RouteObject[] = [
  ...AdvancedSQL,
  ...ViewsAndMaterializedViews,
  ...JSONJSONB,
  ...ExtensionsAndFDW,
];

export default Advanced;
