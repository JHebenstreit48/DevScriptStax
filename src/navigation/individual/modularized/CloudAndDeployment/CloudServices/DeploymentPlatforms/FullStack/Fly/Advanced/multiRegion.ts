import type { Subpage } from '@/types/navigation';

const MultiRegion: Subpage = {
  name: 'Multi-Region',
  subpages: [
    {
      name: 'Machines & Scale',
      path: '/fly/advanced/multi-region/machines-scale',
    },
    {
      name: 'Placement & Spread',
      path: '/fly/advanced/multi-region/placement-spread',
    },
  ],
};

export default MultiRegion;
