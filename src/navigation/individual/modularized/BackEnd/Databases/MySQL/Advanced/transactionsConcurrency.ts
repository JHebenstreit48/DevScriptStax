import type { Subpage } from '@/types/navigation';

const TransactionsConcurrency: Subpage = {
  name: 'Transactions & Concurrency',
  subpages: [
    {
      name: 'Transactions',
      path: '/mysql/advanced/transactions-concurrency/transactions',
    },
    {
      name: 'Isolation Levels',
      path: '/mysql/advanced/transactions-concurrency/isolation-levels',
    },
    {
      name: 'Locking & Deadlocks',
      path: '/mysql/advanced/transactions-concurrency/locking-deadlocks',
    },
  ],
};

export default TransactionsConcurrency;
