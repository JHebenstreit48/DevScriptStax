import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const INNERJOIN = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/joins/innerJOIN'));
const LEFTJOIN = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/joins/leftJOIN'));
const RIGHTJOIN = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/joins/rightJOIN'));
const OuterJoinPatterns = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/joins/outerJoinPatterns'));
const CROSSSELF = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/joins/crossSELF'));

const Joins: RouteObject[] = [
  {
    path: '/mysql/basics/joins/inner-join',
    element: <INNERJOIN />,
  },
  {
    path: '/mysql/basics/joins/left-join',
    element: <LEFTJOIN />,
  },
  {
    path: '/mysql/basics/joins/right-join',
    element: <RIGHTJOIN />,
  },
  {
    path: '/mysql/basics/joins/outer-join-patterns',
    element: <OuterJoinPatterns />,
  },
  {
    path: '/mysql/basics/joins/cross-self',
    element: <CROSSSELF />,
  },
];

export default Joins;
