import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced';

const FirebaseFunctions: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default FirebaseFunctions;
