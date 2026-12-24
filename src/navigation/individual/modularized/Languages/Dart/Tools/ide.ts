import type { Subpage } from '@/types/navigation';

const IDE: Subpage = {
  name: 'IDE Support',
  subpages: [
    {
      name: 'VS Code',
      path: '/dart/tools/ide/vscode',
    },
    {
      name: 'IntelliJ/Android Studio',
      path: '/dart/tools/ide/intellij',
    },
  ],
};

export default IDE;
