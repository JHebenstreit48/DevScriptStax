import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation & IaC',
  subpages: [
    {
      name: 'Alibaba Cloud CLI',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/automation/alibaba-cloud-cli',
    },
    {
      name: 'ROS (Resource Orchestration)',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/automation/ros',
    },
  ],
};

export default Automation;
