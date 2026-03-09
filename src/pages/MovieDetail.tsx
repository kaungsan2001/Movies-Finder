import { useParams, Link } from "react-router";
import {
  Box,
  Typography,
  CircularProgress,
  Chip,
  Grid,
  Avatar,
} from "@mui/material";
import { useMovie, useMovieCredits } from "../hooks/useHook";

export default function MovieDetail() {
  const { id } = useParams();
  const { data: movie, isLoading: movieLoading } = useMovie(id || "");
  const { data: credits, isLoading: creditsLoading } = useMovieCredits(
    id || "",
  );

  if (movieLoading || creditsLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!movie) return <Typography>Movie not found.</Typography>;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : "https://via.placeholder.com/342x513?text=No+Poster";

  return (
    <Box>
      <Box
        sx={{
          height: { xs: 300, md: 500 },
          backgroundImage: `url(${posterUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: 2,
          position: "relative",
          mb: 4,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 100%)",
            borderRadius: 2,
          }}
        />
      </Box>

      <Grid
        container
        spacing={4}
        sx={{ px: { xs: 2, md: 5 }, mt: -15, position: "relative" }}
      >
        <Grid size={{ xs: 12, md: 3 }}>
          <Box
            component="img"
            src={posterUrl}
            alt={movie.title}
            sx={{ width: "100%", borderRadius: 2, boxShadow: 5 }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 9 }} sx={{ color: "text.primary" }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            {movie.title}
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            gutterBottom
            sx={{ fontStyle: "italic" }}
          >
            {movie.tagline}
          </Typography>

          <Box sx={{ display: "flex", gap: 1, my: 2, flexWrap: "wrap" }}>
            {movie.genres?.map((g) => (
              <Chip
                key={g.id}
                label={g.name}
                component={Link}
                to={`/genre/${g.id}`}
                clickable
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>

          <Typography
            variant="body1"
            paragraph
            sx={{ fontSize: "1.1rem", lineHeight: 1.6 }}
          >
            {movie.overview}
          </Typography>

          <Box sx={{ display: "flex", gap: 4, my: 3 }}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Release Date
              </Typography>
              <Typography variant="body1">{movie.release_date}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Runtime
              </Typography>
              <Typography variant="body1">{movie.runtime} min</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Rating
              </Typography>
              <Typography variant="body1">
                {movie.vote_average?.toFixed(1)} / 10
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ mt: 8, px: { xs: 2, md: 5 } }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Top Cast
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            overflowX: "auto",
            pb: 2,
            "&::-webkit-scrollbar": { height: 8 },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(150,150,150,0.5)",
              borderRadius: 4,
            },
          }}
        >
          {credits?.cast?.slice(0, 10).map((person) => (
            <Box
              key={person.id}
              component={Link}
              to={`/person/${person.id}`}
              sx={{
                minWidth: 140,
                textDecoration: "none",
                color: "inherit",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                p: 1,
                borderRadius: 2,
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <Avatar
                src={
                  person.profile_path
                    ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
                    : undefined
                }
                alt={person.name}
                sx={{ width: 100, height: 100, mb: 1 }}
              />
              <Typography
                variant="subtitle2"
                fontWeight="bold"
                noWrap
                sx={{ width: "100%" }}
              >
                {person.name}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                noWrap
                sx={{ width: "100%" }}
              >
                {person.character}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
