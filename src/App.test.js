import { render, screen, within } from '@testing-library/react';
import App from './App';
import { projects } from './data/projects';

test('shows the name and role in the header and intro', () => {
  render(<App />);
  expect(screen.getByRole('banner')).toHaveTextContent('Mariano Guerrero');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/hago software/i);
});

test('lists every project in a numbered index with a source link', () => {
  render(<App />);
  const list = screen.getByRole('list', { name: /índice de proyectos/i });
  const rows = within(list).getAllByRole('listitem');
  expect(rows).toHaveLength(projects.length);
  projects.forEach((p, i) => {
    expect(rows[i]).toHaveTextContent(p.name);
    expect(within(rows[i]).getByRole('link', { name: /código/i })).toHaveAttribute('href', p.repo);
  });
});

test('shows the live link only for projects that have a URL', () => {
  render(<App />);
  const live = screen.queryAllByRole('link', { name: /en vivo/i });
  expect(live).toHaveLength(projects.filter((p) => p.live).length);
  live.forEach((a) => expect(a.getAttribute('href')).toMatch(/^https:\/\//));
});

test('main navigation points to sections that exist', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: /principal/i });
  within(nav).getAllByRole('link').forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    expect(document.getElementById(id)).not.toBeNull();
  });
});

test('does not ship placeholder contact data', () => {
  const { container } = render(<App />);
  expect(container.innerHTML).not.toMatch(/example\.com/);
  expect(screen.getAllByRole('link', { name: /github/i }).some((a) => a.getAttribute('href') === 'https://github.com/mariano115')).toBe(true);
});
