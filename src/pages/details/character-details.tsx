import { Link } from 'react-router-dom';

export function CharacterDetail() {
  return (
    <aside aria-label="Character details">
      <h2>Character details</h2>
      <Link to="/characters">Close</Link>
    </aside>
  );
}
