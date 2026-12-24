import type { Subpage } from '@/types/navigation';

const DataCore: Subpage = {
  name: 'Data (Core)',
  subpages: [
    {
      name: 'JDBC Template',
      path: '/frameworks/spring/spring-main/basics/data-core/jdbc-template',
    },
    {
      name: 'Transactions',
      path: '/frameworks/spring/spring-main/basics/data-core/transactions',
    },
  ],
};

export default DataCore;
