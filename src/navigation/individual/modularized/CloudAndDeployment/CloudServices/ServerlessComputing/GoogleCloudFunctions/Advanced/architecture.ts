import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'Retries & DLQs',
      path: '/google-cloud-functions/advanced/architecture/retries-dlqs',
    },
    {
      name: 'Idempotency',
      path: '/google-cloud-functions/advanced/architecture/idempotency',
    },
  ],
};

export default Architecture;
