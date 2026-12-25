import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'Retries & DLQs',
      path: '/aws-lambda/advanced/architecture/retries-dlqs',
    },
    {
      name: 'Idempotency',
      path: '/aws-lambda/advanced/architecture/idempotency',
    },
  ],
};

export default Architecture;
