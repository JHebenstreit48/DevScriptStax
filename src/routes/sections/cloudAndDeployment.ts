import { RouteObject } from "react-router-dom";

import CloudServices from '@/routes/individual/topics/CloudOps/CloudServices';
// import CloudProviders from '@/routes/individual/topics/CloudAndDeployment/cloudProviders';
import CloudProviders from '@/routes/individual/topics/CloudOps/cloudProviders';

const cloudAndDeployment: RouteObject[] = [
  ...CloudServices,
  // ...CloudProviders,
  ...CloudProviders,
];

export default cloudAndDeployment;