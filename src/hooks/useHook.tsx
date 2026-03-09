import { useQuery } from "@tanstack/react-query";
import {
  getPopularMovies,
  getGenres,
  getMoviesByGenre,
  getTopRatedMovies,
  getTrendingMovies,
  getMovie,
  getMovieCredits,
  searchMovies,
  getPerson,
} from "../api/api";

export function useGenres() {
  return useQuery({
    queryKey: ["genres"],
    queryFn: getGenres,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}

export function useMoviesByGenre(id: string, page: number = 1) {
  return useQuery({
    queryKey: ["movies", "genre", id, page],
    queryFn: () => getMoviesByGenre(id, page),
    enabled: !!id,
  });
}

export function usePopularMovies(page: number = 1) {
  return useQuery({
    queryKey: ["movies", "popular", page],
    queryFn: () => getPopularMovies(page),
  });
}

export function useTopRatedMovies(page: number = 1) {
  return useQuery({
    queryKey: ["movies", "top_rated", page],
    queryFn: () => getTopRatedMovies(page),
  });
}

export function useTrendingMovies(timeWindow: "day" | "week" = "day") {
  return useQuery({
    queryKey: ["movies", "trending", timeWindow],
    queryFn: () => getTrendingMovies(timeWindow),
  });
}

export function useMovie(id: string) {
  return useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovie(id),
    enabled: !!id,
  });
}

export function useMovieCredits(id: string) {
  return useQuery({
    queryKey: ["movie", "credits", id],
    queryFn: () => getMovieCredits(id),
    enabled: !!id,
  });
}

export function useSearchMovies(query: string, page: number = 1) {
  return useQuery({
    queryKey: ["movies", "search", query, page],
    queryFn: () => searchMovies(query, page),
    enabled: !!query,
  });
}

export function usePerson(id: string) {
  return useQuery({
    queryKey: ["person", id],
    queryFn: () => getPerson(id),
    enabled: !!id,
  });
}
