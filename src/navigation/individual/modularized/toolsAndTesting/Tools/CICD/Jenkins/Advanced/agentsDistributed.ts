import type { Subpage } from '@/types/navigation';

const AgentsDistributed: Subpage = {
  name: 'Agents & Distributed',
  subpages: [
    {
      name: 'Distributed Builds',
      path: '/ci-cd/jenkins/advanced/agents-distributed/distributed-builds',
    },
    {
      name: 'Agents, Nodes & Labels',
      path: '/ci-cd/jenkins/advanced/agents-distributed/agents-nodes',
    },
  ],
};

export default AgentsDistributed;
