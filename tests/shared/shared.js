import { test, expect } from '@playwright/test';

export function navbar() {
  test('should see navbar', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'logo' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'go to home page' }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'go to movie page' }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'go to tv page' }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'go to bookmark page' }),
    ).toBeVisible();
  });
}

export function searchbar() {
  test('should see search bar', async ({ page }) => {
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(
      page.getByRole('search', { name: 'search a movie or a tv show' }),
    ).toBeVisible();
  });
}

export function getGridAndCard(gridId) {
  test('should see grid and at least one card', async ({ page }) => {
    const grid = page.getByTestId(gridId);
    const card = grid.getByRole('listitem').first();

    await expect(grid).toBeVisible();
    //checks whether at least one cars has all data
    await expect(card.getByTestId('card title')).not.toBeEmpty();
    await expect(card.getByTestId('card link')).toHaveAttribute('href');
    await expect(card.getByTestId('card link')).toHaveCSS(
      'background-image',
      /url\(.*\)/,
    );
    await expect(
      card.getByRole('button', { name: 'Bookmark this item' }),
    ).toBeVisible();
  });
}

export async function mockApi(page) {
  await page.route('**/api.themoviedb.org/3/**', route =>
    route.fulfill({ json: { results: mockObjFromApi } }),
  );
}

export const mockObjFromApi = [
  {
    adult: false,
    backdrop_path: '/4tjxYg2AbOzzG9G1YuiT2NzYhlH.jpg',
    belongs_to_collection: {
      id: 531241,
      name: 'Spider-Man (MCU) Collection',
      poster_path: '/yeba3Y820OjApZO9aJevDsNeMEd.jpg',
      backdrop_path: '/AvnqpRwlEaYNVL6wzC4RN94EdSd.jpg',
    },
    budget: 225000000,
    genres: [
      { id: 878, name: 'Science Fiction' },
      { id: 28, name: 'Action' },
      { id: 12, name: 'Adventure' },
    ],
    homepage: 'https://spidermanbrandnewday.movie',
    id: 969681,
    imdb_id: 'tt22084616',
    origin_country: ['US'],
    original_language: 'en',
    original_title: 'Spider-Man: Brand New Day',
    overview:
      "Fighting crime full-time as Spider-Man in a world that doesn't remember him—and the pressure of seeing his old friends move on without him—sparks a change in Peter Parker he may not have the power to control. But that transformation might also be the only thing that can stop a shocking new threat to the city and those he loves - a powerful villain no one can even see.",
    popularity: 556.9527,
    poster_path: '/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg',
    production_companies: [
      {
        id: 420,
        logo_path: '/hUzeosd33nzE5MCNsZxCGEKTXaQ.png',
        name: 'Marvel Studios',
        origin_country: 'US',
      },
      {
        id: 5,
        logo_path: '/71BqEFAF4V3qjjMPCpLuyJFB9A.png',
        name: 'Columbia Pictures',
        origin_country: 'US',
      },
      {
        id: 84041,
        logo_path: '/nw4kyc29QRpNtFbdsBHkRSFavvt.png',
        name: 'Pascal Pictures',
        origin_country: 'US',
      },
      {
        id: 22213,
        logo_path: '/qx9K6bFWJupwde0xQDwOvXkOaL8.png',
        name: 'TSG Entertainment',
        origin_country: 'US',
      },
    ],
    production_countries: [
      { iso_3166_1: 'US', name: 'United States of America' },
    ],
    release_date: '2026-07-29',
    revenue: 2517281128,
    runtime: 145,
    softcore: false,
    spoken_languages: [
      { english_name: 'English', iso_639_1: 'en', name: 'English' },
    ],
    status: 'Released',
    tagline: 'A brand new day starts now.',
    title: 'Spider-Man: Brand New Day',
    video: false,
    vote_average: 8.471,
    vote_count: 6218,
  },
  {
    adult: false,
    backdrop_path: '/mKikck71CvVISUSTLk29fwRbH4y.jpg',
    created_by: [
      {
        id: 55936,
        credit_id: '5bda6caac3a3680772005dbc',
        name: 'Jemaine Clement',
        original_name: 'Jemaine Clement',
        gender: 2,
        profile_path: '/6eiNbeurpHb2fxIeT0RrJ0wRI25.jpg',
      },
    ],
    episode_run_time: [],
    first_air_date: '2019-03-27',
    genres: [
      { id: 35, name: 'Comedy' },
      { id: 10765, name: 'Sci-Fi & Fantasy' },
    ],
    homepage: 'https://www.fxnetworks.com/shows/what-we-do-in-the-shadows',
    id: 83631,
    in_production: false,
    languages: ['en'],
    last_air_date: '2024-12-16',
    last_episode_to_air: {
      id: 5496020,
      name: 'The Finale',
      overview: 'A surprising twist leads to a change of plans.',
      vote_average: 7.2,
      vote_count: 19,
      air_date: '2024-12-16',
      episode_number: 11,
      episode_type: 'finale',
      production_code: 'XWS06011',
      runtime: 33,
      season_number: 6,
      show_id: 83631,
      still_path: '/2DtZ830qseZkSlSRurvxQcxgcDv.jpg',
    },
    name: 'What We Do in the Shadows',
    next_episode_to_air: null,
    networks: [
      {
        id: 88,
        logo_path: '/aexGjtcs42DgRtZh7zOxayiry4J.png',
        name: 'FX',
        origin_country: 'US',
      },
    ],
    number_of_episodes: 61,
    number_of_seasons: 6,
    origin_country: ['US'],
    original_language: 'en',
    original_name: 'What We Do in the Shadows',
    overview:
      'A documentary-style look into the daily (or rather, nightly) lives of a group of vampires in Staten Island who have “lived” together for hundreds and hundreds of years.',
    popularity: 3257.6462,
    poster_path: '/wa3ZQE9kLnqwN3vQ0NNjg1NPsCa.jpg',
    production_companies: [
      {
        id: 15990,
        logo_path: '/5cT4zwHA66uNAr2p3CcBDLddXa.png',
        name: 'FX Productions',
        origin_country: 'US',
      },
      {
        id: 160240,
        logo_path: null,
        name: 'Two Canoes Pictures',
        origin_country: 'NZ',
      },
      { id: 65438, logo_path: null, name: '343', origin_country: 'US' },
    ],
    production_countries: [
      { iso_3166_1: 'US', name: 'United States of America' },
      { iso_3166_1: 'NZ', name: 'New Zealand' },
    ],
    seasons: [
      {
        air_date: '2021-09-02',
        episode_count: 10,
        id: 210568,
        name: 'Specials',
        overview: '',
        poster_path: '/6vkHCg6WsvwfC1n1b3AL1VjP8iJ.jpg',
        season_number: 0,
        vote_average: 0,
      },
      {
        air_date: '2019-03-27',
        episode_count: 10,
        id: 111818,
        name: 'Season 1',
        overview:
          'After an unexpected visit from their dark lord and leader, Baron Afanas, the vampires are reminded of what they were initially tasked with upon their arrival in Staten Island over a hundred years ago – total and complete domination of the New World. But what exactly is the best way to go about achieving said domination? Our vérité camera crew follows along as the vampires set out to answer this query.',
        poster_path: '/2Di7dYTLHKYP1viUtTluTFfA6RN.jpg',
        season_number: 1,
        vote_average: 7.7,
      },
      {
        air_date: '2020-04-15',
        episode_count: 10,
        id: 143352,
        name: 'Season 2',
        overview:
          'The vampires try to find their way in a world of human Super Bowl parties, internet trolls, an energy vampire who gets a promotion and becomes drunk on power and of course, all the ghosts, witches, necromancers, zombies and shadowy cloaked assassins who roam freely in the Tri-State area.',
        poster_path: '/qSrKsDrYLYkgqyDpavAGOFbkG8o.jpg',
        season_number: 2,
        vote_average: 8,
      },
      {
        air_date: '2021-09-02',
        episode_count: 10,
        id: 197952,
        name: 'Season 3',
        overview:
          'The vampires are elevated to a new level of power and will encounter the vampire from which all vampires have descended, a tempting Siren, gargoyles, werewolf kickball, Atlantic City casinos, wellness cults, ex-girlfriends, gyms and supernatural curiosities galore. Plus, Colin Robinson is turning 100. And Nandor, faced with his own eternal-life crisis, tries to inject his life with more meaning.',
        poster_path: '/wa3ZQE9kLnqwN3vQ0NNjg1NPsCa.jpg',
        season_number: 3,
        vote_average: 7.6,
      },
      {
        air_date: '2022-07-12',
        episode_count: 10,
        id: 293643,
        name: 'Season 4',
        overview:
          'The vampires return to Staten Island to find their mansion on the verge of total structural collapse — and with no money to repair it. While Nandor’s eternal search for love finally yields results, Nadja finally realizes her dream of opening the hottest vampire nightclub in the Tri-State Area. Laszlo struggles with the question of nature versus nurture as he tries raising Baby Colin to be anything other than an energy vampire. And even Guillermo finds himself on a powerful emotional track that touches on his love for his family, and for others.',
        poster_path: '/pDnU4lEQHqOvjrBdwI7t6HkIPY2.jpg',
        season_number: 4,
        vote_average: 7.5,
      },
      {
        air_date: '2023-07-13',
        episode_count: 10,
        id: 341016,
        name: 'Season 5',
        overview:
          "Nandor feels his familiar (and sometimes friend) Guillermo slipping away as he seems to be spending much more time with Laszlo, whose skills as a gentleman scientist are put to the test as he tries to solve the mystery of the strange and very secret changes Guillermo is going through. Nadja, suffering the effects of a previously-undiagnosed supernatural hex, reconnects with her family - or at least, a family - from the Old Country, Colin pursues the path of so many energy vampires before him by running for political office and The Guide tries to figure out where she fits in as the relative newcomer to this tightly-knit group who've known each other for centuries.",
        poster_path: '/gOWCX91SGKmDZlsd6kpK6Ntki24.jpg',
        season_number: 5,
        vote_average: 7.8,
      },
      {
        air_date: '2024-10-21',
        episode_count: 11,
        id: 403338,
        name: 'Season 6',
        overview:
          'After a very brief stint as a full-blown vampire, Guillermo is re-evaluating his life. Who is he if not a familiar who will do anything to please his Master in hopes of one day being turned into a vampire? Meanwhile, the vampires are reevaluating, too. When their former roommate reappears after a 50-year nap, they realize how little they’ve done in half a century — not one goal accomplished, not one dream pursued, not one part of the New World conquered (except for their street and part of Ashley Street).',
        poster_path: '/vfIYW76ElOUevXyr1IKQXf3hQh9.jpg',
        season_number: 6,
        vote_average: 7.2,
      },
    ],
    softcore: false,
    spoken_languages: [
      { english_name: 'English', iso_639_1: 'en', name: 'English' },
    ],
    status: 'Ended',
    tagline: "Don't ask what they do outside the shadows.",
    type: 'Scripted',
    vote_average: 8,
    vote_count: 1085,
  },
];
