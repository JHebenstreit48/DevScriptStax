import type { Subpage } from '@/types/navigation';

const MemoryErrors: Subpage = {
  name: 'Memory & Errors',
  subpages: [
    {
      name: 'Lifetimes',
      path: '/languages/rust/basics/memory-errors/lifetimes',
    },
    {
      name: 'Result & Option',
      path: '/languages/rust/basics/memory-errors/result-option',
    },
    {
      name: 'Error Patterns',
      path: '/languages/rust/basics/memory-errors/error-patterns',
    },
  ],
};

export default MemoryErrors;
