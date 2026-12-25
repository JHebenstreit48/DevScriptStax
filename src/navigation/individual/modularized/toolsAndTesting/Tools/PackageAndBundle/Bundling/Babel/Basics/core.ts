import type { Subpage } from '@/types/navigation';

const Core: Subpage = {
  name: 'Core Usage',
  subpages: [
    {
      name: 'Transpile JS/TS',
      path: '/tools/bundling/babel/basics/core/transpile',
    },
    {
      name: 'Polyfills (core-js)',
      path: '/tools/bundling/babel/basics/core/polyfills',
    },
  ],
};

export default Core;
