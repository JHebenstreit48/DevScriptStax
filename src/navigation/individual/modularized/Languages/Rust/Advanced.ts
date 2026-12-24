import type { Subpage } from '@/types/navigation';

import AsyncConcurrency from '@/navigation/individual/modularized/Languages/Rust/Advanced/asyncConcurrency';
import Web from '@/navigation/individual/modularized/Languages/Rust/Advanced/web';
import WASM from '@/navigation/individual/modularized/Languages/Rust/Advanced/wasm';
import InteropPerf from '@/navigation/individual/modularized/Languages/Rust/Advanced/interopPerf';
import Quality from '@/navigation/individual/modularized/Languages/Rust/Advanced/quality';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    AsyncConcurrency,
    Web,
    WASM,
    InteropPerf,
    Quality,
  ],
};

export default Advanced;
