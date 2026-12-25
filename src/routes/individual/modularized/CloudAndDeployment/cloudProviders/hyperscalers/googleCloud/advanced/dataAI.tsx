import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BigQuery = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/dataAI/bigquery'));
const VertexAI = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/dataAI/vertexAI'));

const DataAI: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/data-ai/bigquery',
    element: <BigQuery />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/data-ai/vertex-ai',
    element: <VertexAI />,
  },
];

export default DataAI;
