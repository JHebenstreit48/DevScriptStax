import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'High Availability & Fault Tolerance',
      path: '/cloud-providers/hyperscalers/aws/advanced/architecture/high-availability',
    },
    {
      name: 'Serverless with Lambda',
      path: '/cloud-providers/hyperscalers/aws/advanced/architecture/serverless-lambda',
    },
    {
      name: 'Microservices & ECS/EKS',
      path: '/cloud-providers/hyperscalers/aws/advanced/architecture/microservices-ecs-eks',
    },
  ],
};

export default Architecture;
