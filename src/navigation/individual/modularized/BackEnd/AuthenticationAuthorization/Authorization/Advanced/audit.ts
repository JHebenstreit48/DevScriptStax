import type { Subpage } from '@/types/navigation';

const Audit: Subpage = {
  name: 'Audit & Control',
  subpages: [
    {
      name: 'Access Logging',
      path: '/authorization/advanced/audit/logging',
    },
    {
      name: 'Fine-Grained Control',
      path: '/authorization/advanced/audit/fine-grained',
    },
  ],
};

export default Audit;
