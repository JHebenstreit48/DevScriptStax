import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'ECS (Elastic Compute)',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/core-services/ecs',
    },
    {
      name: 'OSS (Object Storage)',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/core-services/oss',
    },
    {
      name: 'ApsaraDB (RDS)',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/core-services/apsaradb-rds',
    },
  ],
};

export default CoreServices;
