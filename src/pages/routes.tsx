import React, { lazy, Suspense } from 'react';
import { PAGE_NAMES, ROUTES } from '../shared/constants.ts';

const Home = lazy(
  () => import(/* webpackChunkName: "home" */ './home/index.tsx'),
);

const routes = [
  {
    page: PAGE_NAMES.HOME,
    element: (
      <Suspense>
        <Home />
      </Suspense>
    ),
    path: ROUTES.HOME,
  },
];

export default routes;
