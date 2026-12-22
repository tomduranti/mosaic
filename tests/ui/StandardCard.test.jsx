import { screen } from '@testing-library/react';
import StandardCard from '@molecules/StandardCard/StandardCard.jsx';
import { renderWithRouter } from '@testutils/utils.js';

test('should render a card', () => {
  renderWithRouter(
    <StandardCard
      id={123}
      title='Mock title'
      posterPath='postePath'
      releaseDate='20/12/1993'
      avgRating={8}
      mediaType='movie'
      video={false}
    />,
  );

  screen.debug();
  expect(screen.getByRole('button')).toBeInTheDocument();
});
