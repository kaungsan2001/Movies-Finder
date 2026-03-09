import { useParams } from "react-router";
import { Box, CircularProgress, Pagination } from "@mui/material";
import { useState } from "react";
import {
  useMoviesByGenre,
  usePopularMovies,
  useTopRatedMovies,
  useTrendingMovies,
  useGenres,
} from "../hooks/useHook";
import MovieList from "../components/MovieList";

export default function CategoryPage() {
  const { type, id } = useParams();
  const [page, setPage] = useState(1);

  // Decide which query to run based on route params
  const { data: genreData } = useGenres();

  const isGenre = !!id;
  const isPopular = type === "popular";
  const isTopRated = type === "top_rated";
  const isTrending = type === "trending";

  const { data: genreQuery, isLoading: genreLoading } = useMoviesByGenre(
    id || "",
    page,
  );
  const { data: popQuery, isLoading: popLoading } = usePopularMovies(page);
  const { data: topQuery, isLoading: topLoading } = useTopRatedMovies(page);
  const { data: trendQuery, isLoading: trendLoading } =
    useTrendingMovies("week");

  let data;
  let isLoading = false;
  let title = "Movies";

  if (isGenre) {
    data = genreQuery;
    isLoading = genreLoading;
    const genreName =
      genreData?.genres.find((g) => g.id.toString() === id)?.name || "Genre";
    title = `${genreName} Movies`;
  } else if (isPopular) {
    data = popQuery;
    isLoading = popLoading;
    title = "Popular Movies";
  } else if (isTopRated) {
    data = topQuery;
    isLoading = topLoading;
    title = "Top Rated Movies";
  } else if (isTrending) {
    data = trendQuery;
    isLoading = trendLoading;
    title = "Trending This Week";
  }

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number,
  ) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <MovieList movies={data?.results || []} title={title} />

      {data?.total_pages && data.total_pages > 1 && !isTrending && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4, mb: 2 }}>
          <Pagination
            count={Math.min(data.total_pages, 500)} // TMDB limits page to 500
            page={page}
            onChange={handlePageChange}
            color="primary"
            size="large"
          />
        </Box>
      )}
    </Box>
  );
}
