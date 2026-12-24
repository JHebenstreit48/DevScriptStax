import type { Subpage } from '@/types/navigation';

const TemplatesStatic: Subpage = {
  name: 'Templates & Static',
  subpages: [
    {
      name: 'Static Files',
      path: '/frameworks/koa/basics/templates-static/static-files',
    },
    {
      name: 'Templating (koa-views)',
      path: '/frameworks/koa/basics/templates-static/templating',
    },
  ],
};

export default TemplatesStatic;
