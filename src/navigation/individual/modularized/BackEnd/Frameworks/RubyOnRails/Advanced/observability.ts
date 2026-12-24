import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logging',
      path: '/frameworks/ruby-on-rails/advanced/observability/logging',
    },
    {
      name: 'Instrumentation',
      path: '/frameworks/ruby-on-rails/advanced/observability/instrumentation',
    },
  ],
};

export default Observability;
