import { RouteObject } from 'react-router-dom';

import IndexesAndPerformance from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Intermediate/IndexesAndPerformance';
import TransactionsAndLocking from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Intermediate/TransactionsAndLocking';

const Intermediate: RouteObject[] = [
  ...IndexesAndPerformance,
  ...TransactionsAndLocking,
];

export default Intermediate;
