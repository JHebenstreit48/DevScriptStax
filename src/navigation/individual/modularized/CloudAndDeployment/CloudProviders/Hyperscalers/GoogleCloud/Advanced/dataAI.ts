import type { Subpage } from '@/types/navigation';

const DataAI: Subpage = {
  name: 'Data & AI Services',
  subpages: [
    {
      name: 'BigQuery',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/data-ai/bigquery',
    },
    {
      name: 'Vertex AI',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/data-ai/vertex-ai',
    },
  ],
};

export default DataAI;
