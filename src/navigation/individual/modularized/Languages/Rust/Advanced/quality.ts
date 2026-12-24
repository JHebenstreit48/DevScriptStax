import type { Subpage } from '@/types/navigation';

const Quality: Subpage = {
  name: 'Quality',
  subpages: [
    {
      name: 'Testing (cargo test)',
      path: '/languages/rust/advanced/quality/testing-cargo-test',
    },
    {
      name: 'Benchmarking (criterion)',
      path: '/languages/rust/advanced/quality/benchmarking-criterion',
    },
  ],
};

export default Quality;
