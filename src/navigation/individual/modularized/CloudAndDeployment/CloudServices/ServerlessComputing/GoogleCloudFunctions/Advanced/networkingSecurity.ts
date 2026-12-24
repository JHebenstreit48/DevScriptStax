import type { Subpage } from '@/types/navigation';

const NetworkingSecurity: Subpage = {
  name: 'Networking & Security',
  subpages: [
    {
      name: 'VPC Connector',
      path: '/google-cloud-functions/advanced/networking-security/vpc-connector',
    },
    {
      name: 'IAM & Service Accounts',
      path: '/google-cloud-functions/advanced/networking-security/iam-service-accounts',
    },
  ],
};

export default NetworkingSecurity;
