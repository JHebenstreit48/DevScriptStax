import type { Subpage } from '@/types/navigation';

const Debug: Subpage = {
  name: 'Debug & Troubleshoot',
  subpages: [
    {
      name: 'Logs / Exec / Inspect',
      path: '/tools/containerization/docker/advanced/debug/logs-exec-inspect',
    },
    {
      name: 'Common Issues',
      path: '/tools/containerization/docker/advanced/debug/common-issues',
    },
  ],
};

export default Debug;
