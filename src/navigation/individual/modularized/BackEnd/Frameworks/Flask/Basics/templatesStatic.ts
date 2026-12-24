import type { Subpage } from '@/types/navigation';

const TemplatesStatic: Subpage = {
  name: 'Templates & Static',
  subpages: [
    {
      name: 'Jinja2',
      path: '/frameworks/flask/basics/templates-static/jinja2',
    },
    {
      name: 'Static Files',
      path: '/frameworks/flask/basics/templates-static/static-files',
    },
  ],
};

export default TemplatesStatic;
