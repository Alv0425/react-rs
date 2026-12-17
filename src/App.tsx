import {
  Link,
  NavLink,
  Navigate,
  Outlet,
  RouterProvider,
  createBrowserRouter,
} from 'react-router-dom';

function Layout() {
  return (
    <main>
      <nav aria-label="Primary navigation">
        <NavLink to="/characters?page=1">Characters</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <Outlet />
    </main>
  );
}

function CharacterCatalog() {
  return (
    <section>
      <h1>Character Catalog</h1>
      <Outlet />
    </section>
  );
}

function CharacterDetail() {
  return (
    <aside aria-label="Character details">
      <h2>Character details</h2>
      <Link to="/characters">Close</Link>
    </aside>
  );
}

function About() {
  return (
    <section>
      <h1>About</h1>
    </section>
  );
}

function NotFound() {
  return (
    <section>
      <h1>404 - Page not found</h1>
      <Link to="/characters">Back to catalog</Link>
    </section>
  );
}

const router = createBrowserRouter([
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
        element: <CharacterCatalog />,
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

export function App() {
  return <RouterProvider router={router} />;
}
