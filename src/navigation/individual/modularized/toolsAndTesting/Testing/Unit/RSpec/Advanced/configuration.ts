import type { Subpage } from '@/types/navigation';

const Configuration: Subpage = {
  name: 'Configuration',
  subpages: [
    {
      name: 'RSpec.configure',
      path: '/testing/unit/rspec/advanced/configuration/rspec-configure',
    },
    {
      name: 'Custom Formatters',
      path: '/testing/unit/rspec/advanced/configuration/custom-formatters',
    },
  ],
};

export default Configuration;
