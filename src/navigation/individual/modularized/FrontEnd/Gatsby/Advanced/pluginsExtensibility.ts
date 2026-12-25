import type { Subpage } from '@/types/navigation';

const PluginsExtensibility: Subpage = {
  name: 'Plugins & Extensibility',
  subpages: [
    {
      name: 'Custom Plugins',
      path: '/gatsby/advanced/plugins-extensibility/custom-plugins',
    },
    {
      name: 'Node APIs (gatsby-node.js)',
      path: '/gatsby/advanced/plugins-extensibility/node-apis',
    },
  ],
};

export default PluginsExtensibility;
