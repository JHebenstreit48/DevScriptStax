import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/Setup';
import Authoring from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/Authoring';
import BuildAndDeploy from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/BuildAndDeploy';
import LocalDev from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/LocalDev';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...Authoring,
  ...BuildAndDeploy,
  ...LocalDev,
];

export default Basics;
