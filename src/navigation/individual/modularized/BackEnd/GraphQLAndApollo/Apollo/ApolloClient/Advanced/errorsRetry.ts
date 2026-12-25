import type { Subpage } from '@/types/navigation';

const ErrorsRetry: Subpage = {
  name: 'Errors & Retry',
  subpages: [
    {
      name: 'Error Handling',
      path: '/apollo/client/advanced/errors-retry/error-handling',
    },
    {
      name: 'Retry Link',
      path: '/apollo/client/advanced/errors-retry/retry-link',
    },
  ],
};

export default ErrorsRetry;
