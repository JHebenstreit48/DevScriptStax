import type { Subpage } from '@/types/navigation';

const Portability: Subpage = {
  name: 'Portability',
  subpages: [
    {
      name: 'Export & Import',
      path: '/tools/api/insomnia/advanced/portability/export-import',
    },
    {
      name: 'Backup & Sync',
      path: '/tools/api/insomnia/advanced/portability/backup-sync',
    },
  ],
};

export default Portability;
