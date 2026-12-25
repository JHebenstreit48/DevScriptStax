import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Transactions = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/transactionsConcurrency/transactions'));
const IsolationLevels = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/transactionsConcurrency/isolationLevels'));
const LockingDeadlocks = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/transactionsConcurrency/lockingDeadlocks'));

const TransactionsConcurrency: RouteObject[] = [
  {
    path: '/mysql/advanced/transactions-concurrency/transactions',
    element: <Transactions />,
  },
  {
    path: '/mysql/advanced/transactions-concurrency/isolation-levels',
    element: <IsolationLevels />,
  },
  {
    path: '/mysql/advanced/transactions-concurrency/locking-deadlocks',
    element: <LockingDeadlocks />,
  },
];

export default TransactionsConcurrency;
