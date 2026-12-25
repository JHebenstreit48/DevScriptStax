import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/Setup';
import RuntimeAndConfig from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/RuntimeAndConfig';
import Invocations from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/Invocations';
import PackagingAndDeploy from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/PackagingAndDeploy';
import Observability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/Observability';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...RuntimeAndConfig,
  ...Invocations,
  ...PackagingAndDeploy,
  ...Observability,
];

export default Basics;
