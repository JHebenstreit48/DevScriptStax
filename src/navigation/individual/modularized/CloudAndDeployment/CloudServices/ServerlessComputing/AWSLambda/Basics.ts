import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/setup';
import RuntimeConfig from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/runtimeConfig';
import Invocations from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/invocations';
import PackagingDeploy from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/packagingDeploy';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AWSLambda/Basics/observability';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    RuntimeConfig,
    Invocations,
    PackagingDeploy,
    Observability,
  ],
};

export default Basics;
