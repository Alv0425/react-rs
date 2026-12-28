import { createBrowserRouter, redirect, type RouteObject } from 'react-router';
import { App } from '../App';
import { NotFound } from '../pages/not-found/not-found';
import { About } from '../pages/about/about';
import { CatalogLayout } from '../pages/catalog/catalog-layout';

export const routes: RouteObject[] = [
  {
    path: '/react-rs/state-management/',
    element: <App />,
    children: [
      {
        index: true,
        element: <CatalogLayout />,
      },
      {
        path: '/react-rs/state-management/about',
        element: <About />,
      },
    ],
  },
  {
    path: '/',
    loader: () => redirect('/react-rs/state-management/'),
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export const router = createBrowserRouter(routes);
