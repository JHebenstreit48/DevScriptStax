import type { Subpage } from '@/types/navigation';

const DataSourceIntegrations: Subpage = {
  name: 'DataSource Integrations',
  subpages: [
    {
      name: 'RESTDataSource',
      path: '/apollo/server/advanced/datasource-integrations/rest-datasource',
    },
    {
      name: 'Custom DataSource',
      path: '/apollo/server/advanced/datasource-integrations/custom',
    },
  ],
};

export default DataSourceIntegrations;
