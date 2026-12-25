import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const Introduction = lazy(
  () =>
    import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/Fundamentals/Introduction')
);
const InstallSetup = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/Fundamentals/installSetup'));
const UseCases = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/Fundamentals/useCases'));

const Fundamentals: RouteObject[] = [
    {
        path: '/mysql/basics/fundamentals/introduction',
        element: <Introduction />,
    },
    {
        path: '/mysql/basics/fundamentals/install-setup',
        element: <InstallSetup />,
    },
    {
        path: '/mysql/basics/fundamentals/use-cases',
        element: <UseCases />,
    },
];

export default Fundamentals;