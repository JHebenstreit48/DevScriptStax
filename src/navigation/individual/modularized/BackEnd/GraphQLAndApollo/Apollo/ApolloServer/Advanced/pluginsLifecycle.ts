import type { Subpage } from '@/types/navigation';

const PluginsLifecycle: Subpage = {
  name: 'Plugins & Lifecycle',
  subpages: [
    {
      name: 'Plugin API',
      path: '/apollo/server/advanced/plugins-lifecycle/plugin-api',
    },
    {
      name: 'Error Masks',
      path: '/apollo/server/advanced/plugins-lifecycle/error-masks',
    },
  ],
};

export default PluginsLifecycle;
