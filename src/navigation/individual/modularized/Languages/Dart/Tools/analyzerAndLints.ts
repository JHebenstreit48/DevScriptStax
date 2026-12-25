import type { Subpage } from '@/types/navigation';

const AnalyzerAndLints: Subpage = {
  name: 'Analyzer & Lints',
  subpages: [
    {
      name: 'dart analyze',
      path: '/dart/tools/analyze/dart-analyze',
    },
    {
      name: 'lints & rules',
      path: '/dart/tools/analyze/lints-rules',
    },
  ],
};

export default AnalyzerAndLints;
