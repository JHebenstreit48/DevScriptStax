import type { Subpage } from '@/types/navigation';

const FileLoaders: Subpage = {
  name: 'File Loaders',
  subpages: [
    {
      name: 'dotenv',
      path: '/environment/tools/file-loaders/dotenv',
    },
    {
      name: 'dotenv-expand',
      path: '/environment/tools/file-loaders/dotenv-expand',
    },
  ],
};

export default FileLoaders;
