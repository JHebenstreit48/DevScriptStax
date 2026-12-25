import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'Background vs Blocking',
      path: '/firebase-functions/advanced/architecture/background-vs-blocking',
    },
    {
      name: 'Idempotency & Retries',
      path: '/firebase-functions/advanced/architecture/idempotency-retries',
    },
  ],
};

export default Architecture;
