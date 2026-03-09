import { Grid, Typography, Box } from "@mui/material";
import MovieCard from "./MovieCard";
import type { MovieType } from "../type/type";

type MovieListProps = {
  movies: MovieType[];
  title?: string;
};

export default function MovieList({ movies, title }: MovieListProps) {
  if (!movies || movies.length === 0) {
    return (
      <Box sx={{ p: 2 }}>
        {title && (
          <Typography variant="h5" gutterBottom>
            {title}
          </Typography>
        )}
        <Typography variant="body1" color="text.secondary">
          No movies found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%", my: 2 }}>
      {title && (
        <Typography
          variant="h5"
          gutterBottom
          sx={{ fontWeight: "bold", mb: 2 }}
        >
          {title}
        </Typography>
      )}
      <Grid container spacing={3}>
        {movies.map((movie) => (
          <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2, xl: 2 }} key={movie.id}>
            <MovieCard movie={movie} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
