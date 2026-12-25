import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Actuator',
      path: '/frameworks/spring/spring-boot/advanced/observability/actuator',
    },
    {
      name: 'Metrics & Tracing',
      path: '/frameworks/spring/spring-boot/advanced/observability/metrics-tracing',
    },
  ],
};

export default Observability;
