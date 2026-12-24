import type { Subpage } from '@/types/navigation';

const DebugTroubleshoot: Subpage = {
  name: 'Debug & Troubleshoot',
  subpages: [
    {
      name: 'Build Logs & Replay',
      path: '/ci-cd/jenkins/advanced/debug-troubleshoot/logs-replay',
    },
    {
      name: 'Common Failures',
      path: '/ci-cd/jenkins/advanced/debug-troubleshoot/common-failures',
    },
  ],
};

export default DebugTroubleshoot;
