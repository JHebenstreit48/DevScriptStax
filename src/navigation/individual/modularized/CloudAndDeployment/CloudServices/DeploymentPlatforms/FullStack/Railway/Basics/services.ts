import type { Subpage } from '@/types/navigation';

const Services: Subpage = {
  name: 'Services',
  subpages: [
    {
      name: 'Web Services',
      path: '/railway/basics/services/web-services',
    },
    {
      name: 'Provisioned DBs',
      path: '/railway/basics/services/provisioned-dbs',
    },
  ],
};

export default Services;
