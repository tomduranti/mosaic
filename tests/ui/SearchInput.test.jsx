import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchInput from '@atoms/SearchInput/SearchInput.jsx';

test('should render search bar', () => {
  render(<SearchInput text='movie' onSearch={vi.fn()} />);
  expect(screen.getByRole('search')).toBeInTheDocument();
  expect(screen.getByRole('button')).toBeInTheDocument();
});

test('should write to search bar', async () => {
  const user = userEvent.setup();
  const writing = 'This is a test';
  render(<SearchInput text='movie' onSearch={vi.fn()} />);

  const input = screen.getByRole('textbox');
  await user.type(input, writing);
  expect(input).toHaveValue(writing);
});

test('should fire search through button', async () => {
  const user = userEvent.setup();
  const onSearchMock = vi.fn();
  render(<SearchInput text='movie' onSearch={onSearchMock} />);
  await user.click(screen.getByRole('button'));
  expect(onSearchMock).toHaveBeenCalledTimes(1);
});
