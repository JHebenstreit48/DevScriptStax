import type { Subpage } from '@/types/navigation';

const WASM: Subpage = {
  name: 'WASM',
  subpages: [
    {
      name: 'wasm-bindgen',
      path: '/languages/rust/advanced/wasm/wasm-bindgen',
    },
    {
      name: 'wasm-pack',
      path: '/languages/rust/advanced/wasm/wasm-pack',
    },
  ],
};

export default WASM;
