import type { Subpage } from '@/types/navigation';

const ViewsForms: Subpage = {
  name: 'Views & Forms',
  subpages: [
    {
      name: 'ERB & Layouts',
      path: '/frameworks/ruby-on-rails/basics/views-forms/erb-layouts',
    },
    {
      name: 'Partials & Helpers',
      path: '/frameworks/ruby-on-rails/basics/views-forms/partials-helpers',
    },
    {
      name: 'Forms & CSRF',
      path: '/frameworks/ruby-on-rails/basics/views-forms/forms-csrf',
    },
  ],
};

export default ViewsForms;
