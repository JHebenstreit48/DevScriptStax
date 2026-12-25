import type { Subpage } from '@/types/navigation';

const Joins: Subpage = {
  name: 'Joins',
  subpages: [
    {
      name: 'INNER JOIN',
      path: '/mysql/basics/joins/inner-join',
    },
    {
      name: 'LEFT JOIN',
      path: '/mysql/basics/joins/left-join',
    },
    {
      name: 'RIGHT JOIN',
      path: '/mysql/basics/joins/right-join',
    },
    {
      name: 'Outer Join Patterns',
      path: '/mysql/basics/joins/outer-join-patterns',
    },
    {
      name: 'CROSS & SELF',
      path: '/mysql/basics/joins/cross-self',
    },
  ],
};

export default Joins;
