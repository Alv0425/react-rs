import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section>
      <h1>404 - Page not found</h1>
      <Link to="/characters">Back to catalog</Link>
    </section>
  );
}
