import type { Subpage } from '@/types/navigation';

const Delivery: Subpage = {
  name: 'Delivery',
  subpages: [
    {
      name: 'CDN & Client Hints (DPR / Width)',
      path: '/front-end/html/images/advanced/delivery/cdn-and-client-hints',
    },
    {
      name: 'Format Fallbacks & Negotiation',
      path: '/front-end/html/images/advanced/delivery/format-fallbacks',
    },
    {
      name: 'Responsive Images (srcset / sizes)',
      path: '/front-end/html/images/advanced/delivery/responsive-images',
    },
    {
      name: 'Art Direction (<picture> / media)',
      path: '/front-end/html/images/advanced/delivery/art-direction',
    },
  ],
};

export default Delivery;
