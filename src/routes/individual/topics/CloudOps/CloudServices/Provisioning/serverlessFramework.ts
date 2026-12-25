import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced';

const ServerlessFramework: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default ServerlessFramework;
