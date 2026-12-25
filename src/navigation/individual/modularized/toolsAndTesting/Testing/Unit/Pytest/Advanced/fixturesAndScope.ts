import type { Subpage } from '@/types/navigation';

const FixturesAndScope: Subpage = {
  name: 'Fixtures & Scope',
  subpages: [
    {
      name: 'Scope & Lifetime',
      path: '/pytest/advanced/fixtures-and-scope/scope-and-lifetime',
    },
    {
      name: 'Autouse & Dynamic',
      path: '/pytest/advanced/fixtures-and-scope/autouse-and-dynamic',
    },
  ],
};

export default FixturesAndScope;
