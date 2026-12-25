import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Advanced';

const AWSLambda: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default AWSLambda;
