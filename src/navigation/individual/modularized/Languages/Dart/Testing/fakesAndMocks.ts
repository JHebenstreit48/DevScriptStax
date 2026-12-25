import type { Subpage } from '@/types/navigation';

const FakesAndMocks: Subpage = {
  name: 'Fakes & Mocks',
  subpages: [
    {
      name: 'mocktail',
      path: '/dart/testing/mocking/mocktail',
    },
    {
      name: 'Hand-rolled Fakes',
      path: '/dart/testing/mocking/fakes',
    },
  ],
};

export default FakesAndMocks;
