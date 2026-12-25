import { RouteObject } from "react-router-dom";

import Render from '@/routes/individual/topics/CloudOps/CloudServices/DeploymentPlatforms/FullStack/render';
import Railway from '@/routes/individual/topics/CloudOps/CloudServices/DeploymentPlatforms/FullStack/railway';
import Fly from '@/routes/individual/topics/CloudOps/CloudServices/DeploymentPlatforms/FullStack/fly';

const FullStack: RouteObject[] = [
    ...Render,
    ...Railway,
    ...Fly,
];
export default FullStack;