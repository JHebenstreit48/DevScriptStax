import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Intro & Syntax',
      path: '/languages/rust/basics/fundamentals/intro-syntax',
    },
    {
      name: 'Ownership & Borrowing',
      path: '/languages/rust/basics/fundamentals/ownership-borrowing',
    },
    {
      name: 'Types & Enums',
      path: '/languages/rust/basics/fundamentals/types-enums',
    },
    {
      name: 'Traits & Generics',
      path: '/languages/rust/basics/fundamentals/traits-generics',
    },
  ],
};

export default Fundamentals;
