import type { Subpage } from '@/types/navigation';

const DataBody: Subpage = {
  name: 'Data & Body',
  subpages: [
    {
      name: 'JSON & urlencoded',
      path: '/frameworks/koa/basics/data-body/json-urlencoded',
    },
    {
      name: 'File Uploads',
      path: '/frameworks/koa/basics/data-body/file-uploads',
    },
  ],
};

export default DataBody;
