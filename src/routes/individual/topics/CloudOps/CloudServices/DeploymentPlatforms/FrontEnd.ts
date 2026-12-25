import { RouteObject } from "react-router-dom";

import Netlify from '@/routes/individual/topics/CloudOps/CloudServices/DeploymentPlatforms/FrontEnd/netlify';
import Vercel from '@/routes/individual/topics/CloudOps/CloudServices/DeploymentPlatforms/FrontEnd/vercel';
import CloudflarePages from '@/routes/individual/topics/CloudOps/CloudServices/DeploymentPlatforms/FrontEnd/cloudflarePages';

const FrontEnd: RouteObject[] = [
    ...Netlify,
    ...Vercel,
    ...CloudflarePages,
];
export default FrontEnd;