import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logging (Node)',
      path: '/frameworks/nodejs/advanced/observability/logging-node',
    },
    {
      name: 'Diagnostics & async_hooks',
      path: '/frameworks/nodejs/advanced/observability/diagnostics-async-hooks',
    },
  ],
};

export default Observability;
