import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'EC2 (Compute)',
      path: '/cloud-providers/hyperscalers/aws/basics/core-services/ec2',
    },
    {
      name: 'S3 (Storage)',
      path: '/cloud-providers/hyperscalers/aws/basics/core-services/s3',
    },
    {
      name: 'RDS (Databases)',
      path: '/cloud-providers/hyperscalers/aws/basics/core-services/rds',
    },
    {
      name: 'VPC & Networking',
      path: '/cloud-providers/hyperscalers/aws/basics/core-services/vpc-and-networking',
    },
  ],
};

export default CoreServices;
