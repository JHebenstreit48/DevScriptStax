import type { Subpage } from '@/types/navigation';

const Workspace: Subpage = {
  name: 'Files & Workspace',
  subpages: [
    {
      name: 'Files & Folders',
      path: '/tools/vscode/basics/workspace/files-folders',
    },
    {
      name: 'Workspace vs User',
      path: '/tools/vscode/basics/workspace/workspace-vs-user',
    },
    {
      name: 'Settings Basics',
      path: '/tools/vscode/basics/workspace/settings-basics',
    },
  ],
};

export default Workspace;
