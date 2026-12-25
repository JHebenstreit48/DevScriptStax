import type { Subpage } from '@/types/navigation';

const Quality: Subpage = {
  name: 'Quality',
  subpages: [
    {
      name: 'go vet & staticcheck',
      path: '/go/tools/quality/vet-staticcheck',
    },
    {
      name: 'lint (golangci-lint)',
      path: '/go/tools/quality/golangci-lint',
    },
  ],
};

export default Quality;
