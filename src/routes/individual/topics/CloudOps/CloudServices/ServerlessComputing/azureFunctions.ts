import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced';

const AzureFunctions: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default AzureFunctions;
