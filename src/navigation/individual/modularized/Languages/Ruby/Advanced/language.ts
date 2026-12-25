import type { Subpage } from '@/types/navigation';

const Language: Subpage = {
  name: 'Language',
  subpages: [
    {
      name: 'Metaprogramming',
      path: '/languages/ruby/advanced/language/metaprogramming',
    },
    {
      name: 'Mixins & Refinements',
      path: '/languages/ruby/advanced/language/mixins-refinements',
    },
    {
      name: 'Enumerators & Lazy',
      path: '/languages/ruby/advanced/language/enumerators-lazy',
    },
  ],
};

export default Language;
