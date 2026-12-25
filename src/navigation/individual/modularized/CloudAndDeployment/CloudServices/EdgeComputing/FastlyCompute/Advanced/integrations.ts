import type { Subpage } from '@/types/navigation';

const Integrations: Subpage = {
  name: 'Integrations',
  subpages: [
    {
      name: 'VCL Interop',
      path: '/fastly-compute/advanced/integrations/vcl-interop',
    },
    {
      name: 'CDN Features',
      path: '/fastly-compute/advanced/integrations/cdn-features',
    },
  ],
};

export default Integrations;
