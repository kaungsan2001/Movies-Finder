import { useSearchParams } from "react-router";
import { Box, Typography, CircularProgress, Pagination } from "@mui/material";
import { useState, useEffect } from "react";
import { useSearchMovies } from "../hooks/useHook";
import MovieList from "../components/MovieList";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [page, setPage] = useState(1);

  // Reset page when query changes
  useEffect(() => {
    setPage(1);
  }, [query]);

  const { data, isLoading, isError } = useSearchMovies(query, page);

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number,
  ) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!query) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h5">Please enter a search term.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold", mb: 2 }}>
        Search Results for "{query}"
      </Typography>

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
          <CircularProgress />
        </Box>
      ) : isError ? (
        <Typography color="error">
          An error occurred while searching.
        </Typography>
      ) : (
        <>
          <MovieList movies={data?.results || []} />

          {data?.results && data.results.length === 0 && (
            <Typography variant="body1" color="text.secondary">
              No results found. Try a different search term.
            </Typography>
          )}

          {data?.total_pages && data.total_pages > 1 && (
            <Box
              sx={{ display: "flex", justifyContent: "center", mt: 4, mb: 2 }}
            >
              <Pagination
                count={Math.min(data.total_pages, 500)}
                page={page}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </>
      )}
    </Box>
  );
}
