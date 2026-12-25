import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const WatsonAPIs = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/aiData/watsonAPIs'));
const WatsonStudio = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/aiData/watsonStudio'));

const AiData: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/ibm-cloud/advanced/ai-data/watson-apis',
    element: <WatsonAPIs />,
  },
  {
    path: '/cloud-providers/enterprise/ibm-cloud/advanced/ai-data/watson-studio',
    element: <WatsonStudio />,
  },
];

export default AiData;
