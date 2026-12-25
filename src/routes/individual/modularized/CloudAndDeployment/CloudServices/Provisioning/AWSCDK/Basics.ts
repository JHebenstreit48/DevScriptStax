import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/Setup';
import Authoring from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/Authoring';
import Deploys from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/Deploys';
import AssetsAndPipelines from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/AssetsAndPipelines';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...Authoring,
  ...Deploys,
  ...AssetsAndPipelines,
];

export default Basics;
