import type { Subpage } from '@/types/navigation';

const CoreConcepts: Subpage = {
  name: 'Core Concepts',
  subpages: [
    {
      name: 'Variables & Types',
      path: '/go/basics/core-concepts/variables-types',
    },
    {
      name: 'Structs & Interfaces',
      path: '/go/basics/core-concepts/structs-interfaces',
    },
    {
      name: 'Concurrency Intro',
      path: '/go/basics/core-concepts/concurrency-intro',
    },
  ],
};

export default CoreConcepts;
