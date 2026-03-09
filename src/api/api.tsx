import type {
  MovieResponseType,
  GenreType,
  MovieDetailType,
  CreditsResponseType,
  PersonType,
} from "../type/type";

const API_BASE_URL = "https://api.themoviedb.org/3";

const getOptions = () => {
  const token = import.meta.env.VITE_ACCESS_TOKEN;
  if (!token) {
    throw new Error("VITE_ACCESS_TOKEN is not defined");
  }
  return {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  };
};

export async function getGenres(): Promise<{ genres: GenreType[] }> {
  const res = await fetch(`${API_BASE_URL}/genre/movie/list`, getOptions());
  if (!res.ok) throw new Error("Failed to fetch genres");
  return res.json();
}

export async function getMoviesByGenre(
  id: string,
  page: number = 1,
): Promise<MovieResponseType> {
  const res = await fetch(
    `${API_BASE_URL}/discover/movie?with_genres=${id}&page=${page}`,
    getOptions(),
  );
  if (!res.ok) throw new Error("Failed to fetch movies by genre");
  return res.json();
}

export async function getPopularMovies(
  page: number = 1,
): Promise<MovieResponseType> {
  const res = await fetch(
    `${API_BASE_URL}/movie/popular?page=${page}`,
    getOptions(),
  );
  if (!res.ok) throw new Error("Failed to fetch popular movies");
  return res.json();
}

export async function getTopRatedMovies(
  page: number = 1,
): Promise<MovieResponseType> {
  const res = await fetch(
    `${API_BASE_URL}/movie/top_rated?page=${page}`,
    getOptions(),
  );
  if (!res.ok) throw new Error("Failed to fetch top rated movies");
  return res.json();
}

export async function getTrendingMovies(
  timeWindow: "day" | "week" = "day",
): Promise<MovieResponseType> {
  const res = await fetch(
    `${API_BASE_URL}/trending/movie/${timeWindow}`,
    getOptions(),
  );
  if (!res.ok) throw new Error("Failed to fetch trending movies");
  return res.json();
}

export async function getMovie(id: string): Promise<MovieDetailType> {
  const res = await fetch(`${API_BASE_URL}/movie/${id}`, getOptions());
  if (!res.ok) throw new Error("Failed to fetch movie details");
  return res.json();
}

export async function getMovieCredits(
  id: string,
): Promise<CreditsResponseType> {
  const res = await fetch(`${API_BASE_URL}/movie/${id}/credits`, getOptions());
  if (!res.ok) throw new Error("Failed to fetch movie credits");
  return res.json();
}

export async function searchMovies(
  query: string,
  page: number = 1,
): Promise<MovieResponseType> {
  const res = await fetch(
    `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}`,
    getOptions(),
  );
  if (!res.ok) throw new Error("Failed to search movies");
  return res.json();
}

export async function getPerson(id: string): Promise<PersonType> {
  const res = await fetch(`${API_BASE_URL}/person/${id}`, getOptions());
  if (!res.ok) throw new Error("Failed to fetch person details");
  return res.json();
}
