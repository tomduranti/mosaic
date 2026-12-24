import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookmarkItem from '@atoms/BookmarkItem/BookmarkItem.jsx';

test('should render bookmark button', () => {
  render(<BookmarkItem />);
  expect(screen.getByRole('button')).toBeInTheDocument();
});

test('should display bookmarked button upon click', async () => {
  const user = userEvent.setup();
  render(<BookmarkItem />);

  const button = screen.getByRole('button');
  expect(button).toHaveAttribute('aria-pressed', 'false');
  await user.click(button);
  expect(button).toHaveAttribute('aria-pressed', 'true');
});
