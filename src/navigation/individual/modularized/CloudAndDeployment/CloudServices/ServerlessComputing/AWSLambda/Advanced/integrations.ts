import type { Subpage } from '@/types/navigation';

const Integrations: Subpage = {
  name: 'Integrations',
  subpages: [
    {
      name: 'API Gateway',
      path: '/aws-lambda/advanced/integrations/api-gateway',
    },
    {
      name: 'EventBridge / SQS / SNS',
      path: '/aws-lambda/advanced/integrations/eventbridge-sqs-sns',
    },
  ],
};

export default Integrations;
