import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { Link } from "react-router";
import type { MovieType } from "../type/type";

type MovieCardProps = {
  movie: MovieType;
};

export default function MovieCard({ movie }: MovieCardProps) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : "https://via.placeholder.com/342x513?text=No+Poster";

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
      }}
    >
      <img
        src={imageUrl}
        alt={movie.title || movie.original_title}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <CardActionArea
        component={Link}
        to={`/movie/${movie.id}`}
        sx={{ flexGrow: 1 }}
      >
        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
          <Typography
            gutterBottom
            variant="subtitle1"
            component="div"
            noWrap
            sx={{ fontWeight: "bold" }}
          >
            {movie.title || movie.original_title}
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {movie.release_date?.split("-")[0]}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <StarIcon fontSize="small" sx={{ color: "gold" }} />
              <Typography variant="body2" fontWeight="bold">
                {movie.vote_average?.toFixed(1)}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
