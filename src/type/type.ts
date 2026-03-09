export type GenreType = {
  id: number;
  name: string;
};

export type MovieType = {
  id: number;
  backdrop_path: string;
  original_language: string;
  original_title: string;
  title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
};

export type MovieResponseType = {
  page: number;
  results: MovieType[];
  total_pages: number;
  total_results: number;
};

export type PersonType = {
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  deathday: string | null;
  known_for_department: string;
  place_of_birth: string | null;
  profile_path: string | null;
};

export type CastType = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
};

export type CrewType = {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
};

export type CreditsResponseType = {
  id: number;
  cast: CastType[];
  crew: CrewType[];
};

export type MovieDetailType = MovieType & {
  genres: GenreType[];
  runtime: number;
  tagline: string;
  budget: number;
  revenue: number;
  status: string;
};
