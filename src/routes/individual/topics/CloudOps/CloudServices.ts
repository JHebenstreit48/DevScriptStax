import { RouteObject } from "react-router-dom";

import DeploymentPlatforms from '@/routes/individual/topics/CloudOps/CloudServices/DeploymentPlatforms';
import ServerlessComputing from '@/routes/individual/topics/CloudOps/CloudServices/serverlessComputing';
import EdgeComputing from '@/routes/individual/topics/CloudOps/CloudServices/edgeComputing';
import Provisioning from '@/routes/individual/topics/CloudOps/CloudServices/provisioning';

const CloudServices: RouteObject[] = [
    ...DeploymentPlatforms,
    ...ServerlessComputing,
    ...EdgeComputing,
    ...Provisioning,
];

export default CloudServices;