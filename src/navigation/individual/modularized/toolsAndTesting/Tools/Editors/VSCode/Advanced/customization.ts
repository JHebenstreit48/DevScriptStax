import type { Subpage } from '@/types/navigation';

const Customization: Subpage = {
  name: 'Customization',
  subpages: [
    {
      name: 'Keybindings',
      path: '/tools/vscode/advanced/customization/keybindings',
    },
    {
      name: 'settings.json',
      path: '/tools/vscode/advanced/customization/settings-json',
    },
    {
      name: 'Snippets',
      path: '/tools/vscode/advanced/customization/snippets',
    },
  ],
};

export default Customization;
