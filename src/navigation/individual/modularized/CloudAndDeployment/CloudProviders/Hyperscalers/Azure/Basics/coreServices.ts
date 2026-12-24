import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'Virtual Machines',
      path: '/cloud-providers/hyperscalers/azure/basics/core-services/virtual-machines',
    },
    {
      name: 'Blob Storage',
      path: '/cloud-providers/hyperscalers/azure/basics/core-services/blob-storage',
    },
    {
      name: 'Azure SQL',
      path: '/cloud-providers/hyperscalers/azure/basics/core-services/azure-sql',
    },
    {
      name: 'Virtual Networks',
      path: '/cloud-providers/hyperscalers/azure/basics/core-services/virtual-networks',
    },
  ],
};

export default CoreServices;
