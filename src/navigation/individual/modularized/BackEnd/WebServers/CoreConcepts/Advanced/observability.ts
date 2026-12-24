import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Access & Error Logs',
      path: '/servers-general/advanced/observability/access-and-error-logs',
    },
    {
      name: 'Metrics & Exporters',
      path: '/servers-general/advanced/observability/metrics-and-exporters',
    },
    {
      name: 'Tracing Basics',
      path: '/servers-general/advanced/observability/tracing-basics',
    },
    {
      name: 'Backups & Restore',
      path: '/servers-general/advanced/observability/backups-and-restore',
    },
  ],
};

export default Observability;
