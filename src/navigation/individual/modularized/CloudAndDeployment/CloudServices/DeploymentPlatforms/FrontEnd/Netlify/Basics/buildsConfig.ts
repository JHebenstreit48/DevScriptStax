import type { Subpage } from '@/types/navigation';

const BuildsConfig: Subpage = {
  name: 'Builds & Config',
  subpages: [
    {
      name: 'Build Settings (netlify.toml)',
      path: '/cloud-services/deployment/front-end/netlify/basics/builds-config/build-settings',
    },
    {
      name: 'Env Vars & Secrets',
      path: '/cloud-services/deployment/front-end/netlify/basics/builds-config/env-vars-secrets',
    },
  ],
};

export default BuildsConfig;
