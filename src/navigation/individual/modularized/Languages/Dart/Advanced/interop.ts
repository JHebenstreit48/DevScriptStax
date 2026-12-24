import type { Subpage } from '@/types/navigation';

const Interop: Subpage = {
  name: 'Interop',
  subpages: [
    {
      name: 'FFI',
      path: '/dart/advanced/interop/ffi',
    },
    {
      name: 'JS Interop',
      path: '/dart/advanced/interop/js',
    },
  ],
};

export default Interop;
