import { Box, Typography, IconButton, useTheme } from "@mui/material";
import SwipeableViews from "react-swipeable-views";
import { autoPlay } from "react-swipeable-views-utils";
import { useState } from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

import type { MovieType } from "../type/type";

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

type HeroCarouselProps = {
  movies: MovieType[];
};

export default function HeroCarousel({ movies }: HeroCarouselProps) {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);

  if (!movies || movies.length === 0) return null;

  const maxSteps = Math.min(movies.length, 5); // Show top 5 in carousel
  const carouselMovies = movies.slice(0, maxSteps);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => (prevActiveStep + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep(
      (prevActiveStep) => (prevActiveStep - 1 + maxSteps) % maxSteps,
    );
  };

  const handleStepChange = (step: number) => {
    setActiveStep(step);
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "50vh", md: "70vh" },
        mb: 6,
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <AutoPlaySwipeableViews
        axis={theme.direction === "rtl" ? "x-reverse" : "x"}
        index={activeStep}
        onChangeIndex={handleStepChange}
        enableMouseEvents
        interval={6000}
        style={{ height: "100%" }}
        containerStyle={{ height: "100%" }}
      >
        {carouselMovies.map((movie, index) => {
          const backdropUrl = movie.backdrop_path
            ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
            : "https://via.placeholder.com/1280x720?text=No+Backdrop";

          return (
            <Box
              key={movie.id}
              sx={{ height: "100%", width: "100%", position: "relative" }}
            >
              {Math.abs(activeStep - index) <= 2 ? (
                <>
                  <Box
                    sx={{
                      height: "100%",
                      width: "100%",
                      backgroundImage: `url(${backdropUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "top",
                    }}
                  />
                  {/* Gradient Overlay */}
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 100%)",
                    }}
                  />

                  {/* Content */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      p: { xs: 3, md: 6, lg: 8 },
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      justifyContent: "flex-end",
                      height: "100%",
                      color: "white",
                    }}
                  >
                    <Typography
                      variant="h2"
                      component="h1"
                      fontWeight="bold"
                      gutterBottom
                      sx={{
                        fontSize: { xs: "2rem", sm: "3rem", md: "4rem" },
                        maxWidth: "80%",
                        textShadow: "2px 2px 4px rgba(0,0,0,0.6)",
                      }}
                    >
                      {movie.title}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: { xs: "1rem", md: "1.25rem" },
                        maxWidth: { xs: "100%", md: "60%" },
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        mb: 4,
                        textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                      }}
                    >
                      {movie.overview}
                    </Typography>
                  </Box>
                </>
              ) : null}
            </Box>
          );
        })}
      </AutoPlaySwipeableViews>

      {/* Navigation Arrows */}
      <IconButton
        onClick={handleBack}
        sx={{
          position: "absolute",
          top: "50%",
          left: 16,
          transform: "translateY(-50%)",
          color: "white",
          bgcolor: "rgba(0,0,0,0.3)",
          "&:hover": { bgcolor: "rgba(0,0,0,0.6)" },
          zIndex: 2,
        }}
      >
        <ArrowBackIosNewIcon />
      </IconButton>
      <IconButton
        onClick={handleNext}
        sx={{
          position: "absolute",
          top: "50%",
          right: 16,
          transform: "translateY(-50%)",
          color: "white",
          bgcolor: "rgba(0,0,0,0.3)",
          "&:hover": { bgcolor: "rgba(0,0,0,0.6)" },
          zIndex: 2,
        }}
      >
        <ArrowForwardIosIcon />
      </IconButton>

      {/* Pagination Dots */}
      <Box
        sx={{
          position: "absolute",
          bottom: 16,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 1,
          zIndex: 2,
        }}
      >
        {carouselMovies.map((_, index) => (
          <Box
            key={index}
            onClick={() => handleStepChange(index)}
            sx={{
              width: activeStep === index ? 24 : 8,
              height: 8,
              borderRadius: 4,
              bgcolor:
                activeStep === index ? "primary.main" : "rgba(255,255,255,0.5)",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
