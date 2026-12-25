import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AltAndSemantics = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/basics/semanticsAndFormats/altAndSemantics'));
const FormatsOverview = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/basics/semanticsAndFormats/formatsOverview'));
const FigureAndFigcaption = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/basics/semanticsAndFormats/figureAndFigcaption'));

const SemanticsAndFormats: RouteObject[] = [
  {
    path: '/front-end/html/images/basics/semantics-and-formats/alt-and-semantics',
    element: <AltAndSemantics />,
  },
  {
    path: '/front-end/html/images/basics/semantics-and-formats/formats-overview',
    element: <FormatsOverview />,
  },
  {
    path: '/front-end/html/images/basics/semantics-and-formats/figure-and-figcaption',
    element: <FigureAndFigcaption />,
  },
];

export default SemanticsAndFormats;
