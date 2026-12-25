import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/Setup';
import Projects from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/Projects';
import Functions from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/Functions';
import Deploys from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/Deploys';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...Projects,
  ...Functions,
  ...Deploys,
];

export default Basics;
