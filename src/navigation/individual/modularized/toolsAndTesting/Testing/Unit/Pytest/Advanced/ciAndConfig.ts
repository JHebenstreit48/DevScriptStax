import type { Subpage } from '@/types/navigation';

const CIAndConfig: Subpage = {
  name: 'CI & Config',
  subpages: [
    {
      name: 'pyproject / pytest.ini',
      path: '/pytest/advanced/ci-and-config/pyproject-and-pytest-ini',
    },
    {
      name: 'CI Integration',
      path: '/pytest/advanced/ci-and-config/ci-integration',
    },
  ],
};

export default CIAndConfig;
