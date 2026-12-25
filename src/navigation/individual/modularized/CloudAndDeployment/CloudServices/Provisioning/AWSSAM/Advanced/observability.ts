import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Tracing & Logs',
      path: '/aws-sam/advanced/observability/tracing-logs',
    },
    {
      name: 'Alarms',
      path: '/aws-sam/advanced/observability/alarms',
    },
  ],
};

export default Observability;
