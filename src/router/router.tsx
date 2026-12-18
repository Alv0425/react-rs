import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Layout } from '../components/main-layout/layout';
import { CharactersCatalog } from '../pages/catalog/character-catalog';
import { CharacterDetail } from '../pages/details/character-details';
import { About } from '../pages/about-page/about-page';
import { NotFound } from '../pages/404/not-found';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/characters?page=1" replace />,
      },
      {
        path: 'characters',
        element: <CharactersCatalog />,
        children: [
          {
            path: ':id',
            element: <CharacterDetail />,
          },
        ],
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
