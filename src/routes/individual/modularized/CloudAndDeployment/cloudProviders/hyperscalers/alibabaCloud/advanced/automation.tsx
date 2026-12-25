import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AlibabaCloudCLI = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/automation/alibabaCloudCLI'));
const ROS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/automation/ros'));

const Automation: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/automation/alibaba-cloud-cli',
    element: <AlibabaCloudCLI />,
  },
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/automation/ros',
    element: <ROS />,
  },
];

export default Automation;
