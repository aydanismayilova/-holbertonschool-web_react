import { render, screen } from '@testing-library/react';
import App from './App';

test('renders School Dashboard heading', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /school dashboard/i })
  ).toBeInTheDocument();
});

test('renders body and footer text', () => {
  render(<App />);

  expect(
    screen.getByText(/login to access the full dashboard/i)
  ).toBeInTheDocument();

  expect(
    screen.getByText(/copyright 2020 - holberton school/i)
  ).toBeInTheDocument();
});

test('renders the logo image', () => {
  render(<App />);

  expect(
    screen.getByAltText(/holberton logo/i)
  ).toBeInTheDocument();
});