import { RouteObject } from 'react-router-dom';

import UseCases from '@/routes/individual/modularized/BackEnd/Frameworks/websockets/advanced/useCases';
import Security from '@/routes/individual/modularized/BackEnd/Frameworks/websockets/advanced/security';

const Advanced: RouteObject[] = [
  ...UseCases,
  ...Security,
];

export default Advanced;
