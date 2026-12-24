import type { Subpage } from '@/types/navigation';

const PluginAuthoring: Subpage = {
  name: 'Plugin Authoring',
  subpages: [
    {
      name: 'Plugin Anatomy',
      path: '/css/tools/postprocessors/postcss/advanced/plugin-authoring/plugin-anatomy',
    },
    {
      name: 'AST Walk & Transforms',
      path: '/css/tools/postprocessors/postcss/advanced/plugin-authoring/ast-walk-and-transforms',
    },
  ],
};

export default PluginAuthoring;
