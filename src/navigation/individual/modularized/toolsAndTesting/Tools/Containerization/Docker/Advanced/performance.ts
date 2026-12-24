import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Image Optimization',
      path: '/tools/containerization/docker/image-optimization',
    },
    {
      name: 'Build Cache & buildx',
      path: '/tools/containerization/docker/advanced/perf/build-cache-buildx',
    },
  ],
};

export default Performance;
