import { RouteObject } from 'react-router-dom';

import AWSLambda from '@/routes/individual/topics/CloudOps/CloudServices/ServerlessComputing/awsLambda';
import GoogleCloudFunctions from '@/routes/individual/topics/CloudOps/CloudServices/ServerlessComputing/googleCloudFunctions';
import AzureFunctions from '@/routes/individual/topics/CloudOps/CloudServices/ServerlessComputing/azureFunctions';
import FirebaseFunctions from '@/routes/individual/topics/CloudOps/CloudServices/ServerlessComputing/firebaseFunctions';

const ServerlessComputing: RouteObject[] = [
  ...AWSLambda,
  ...GoogleCloudFunctions,
  ...AzureFunctions,
  ...FirebaseFunctions,
];

export default ServerlessComputing;
