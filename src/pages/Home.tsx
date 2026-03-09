import { Box, CircularProgress } from "@mui/material";
import {
  useTrendingMovies,
  usePopularMovies,
  useTopRatedMovies,
} from "../hooks/useHook";
import MovieList from "../components/MovieList";
import HeroCarousel from "../components/HeroCarousel";

export default function Home() {
  const { data: trending, isLoading: trendingLoading } =
    useTrendingMovies("week");
  const { data: popular, isLoading: popularLoading } = usePopularMovies(1);
  const { data: topRated, isLoading: topRatedLoading } = useTopRatedMovies(1);

  if (trendingLoading && popularLoading && topRatedLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: -3, mx: -3, mb: 4 }}>
      {trending?.results && <HeroCarousel movies={trending.results} />}

      <Box sx={{ px: 3 }}>
        {trending?.results && (
          <MovieList
            movies={trending.results.slice(0, 6)}
            title="Trending Today"
          />
        )}
        {popular?.results && (
          <MovieList
            movies={popular.results.slice(0, 6)}
            title="Popular Movies"
          />
        )}
        {topRated?.results && (
          <MovieList
            movies={topRated.results.slice(0, 6)}
            title="Top Rated Movies"
          />
        )}
      </Box>
    </Box>
  );
}
