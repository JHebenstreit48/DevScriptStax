import type { Subpage } from '@/types/navigation';

const FrameworkIntegrations: Subpage = {
  name: 'Framework Integrations',
  subpages: [
    {
      name: 'React Integration',
      path: '/testing/framework/vitest/advanced/frameworks/react',
    },
    {
      name: 'Vue/Svelte Integration',
      path: '/testing/framework/vitest/advanced/frameworks/vue-svelte',
    },
  ],
};

export default FrameworkIntegrations;
