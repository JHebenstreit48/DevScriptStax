import type { Subpage } from '@/types/navigation';

const AOPAdvanced: Subpage = {
  name: 'AOP Advanced',
  subpages: [
    {
      name: 'Pointcuts & Proxies',
      path: '/frameworks/spring/spring-main/advanced/aop-advanced/pointcuts-proxies',
    },
    {
      name: 'Tx AOP',
      path: '/frameworks/spring/spring-main/advanced/aop-advanced/transaction-aop',
    },
  ],
};

export default AOPAdvanced;
