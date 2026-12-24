import type { Subpage } from '@/types/navigation';

const PipelineDesign: Subpage = {
  name: 'Pipeline Design',
  subpages: [
    {
      name: 'Ordering & Conflicts',
      path: '/css/tools/postprocessors/advanced/pipeline-design/ordering-and-conflicts',
    },
    {
      name: 'Env-Aware Pipelines',
      path: '/css/tools/postprocessors/advanced/pipeline-design/env-aware-pipelines',
    },
  ],
};

export default PipelineDesign;
