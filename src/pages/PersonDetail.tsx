import { useParams } from "react-router";
import { Box, Typography, CircularProgress, Grid } from "@mui/material";
import { usePerson } from "../hooks/useHook";

export default function PersonDetail() {
  const { id } = useParams();
  const { data: person, isLoading } = usePerson(id || "");

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!person) return <Typography>Person not found.</Typography>;

  const profileUrl = person.profile_path
    ? `https://image.tmdb.org/t/p/w342${person.profile_path}`
    : "https://via.placeholder.com/342x513?text=No+Photo";

  return (
    <Box sx={{ px: { xs: 2, md: 5 }, py: 4 }}>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Box
            component="img"
            src={profileUrl}
            alt={person.name}
            sx={{ width: "100%", borderRadius: 2, boxShadow: 5 }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            {person.name}
          </Typography>
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              color="text.secondary"
            >
              Personal Info
            </Typography>
            <Typography variant="body2">
              <strong>Known For:</strong> {person.known_for_department}
            </Typography>
            <Typography variant="body2">
              <strong>Birthday:</strong> {person.birthday || "Unknown"}
            </Typography>
            {person.deathday && (
              <Typography variant="body2">
                <strong>Deathday:</strong> {person.deathday}
              </Typography>
            )}
            <Typography variant="body2">
              <strong>Place of Birth:</strong>{" "}
              {person.place_of_birth || "Unknown"}
            </Typography>
          </Box>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Biography
          </Typography>
          <Typography
            variant="body1"
            paragraph
            sx={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}
          >
            {person.biography || "We don't have a biography for this person."}
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
}
