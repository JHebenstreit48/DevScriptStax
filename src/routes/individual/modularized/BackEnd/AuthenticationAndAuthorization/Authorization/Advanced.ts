import { RouteObject } from 'react-router-dom';

import SystemsAndDesign from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authorization/Advanced/SystemsAndDesign';
import AuditAndControl from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authorization/Advanced/AuditAndControl';

const Advanced: RouteObject[] = [
  ...SystemsAndDesign,
  ...AuditAndControl,
];

export default Advanced;
