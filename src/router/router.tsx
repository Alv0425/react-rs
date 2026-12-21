import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Layout } from '../components/main-layout/layout';
import { CharactersCatalog } from '../pages/catalog/character-catalog';
import { CharacterDetails } from '../pages/details/character-details';
import { About } from '../pages/about-page/about-page';
import { NotFound } from '../pages/404/not-found';
import { catalogLoader } from './catalog-loader';
import { characterLoader } from './details-loader';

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
        loader: catalogLoader,
        children: [
          {
            path: ':id',
            element: <CharacterDetails />,
            loader: characterLoader,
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
