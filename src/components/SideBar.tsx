import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";
import StarIcon from "@mui/icons-material/Star";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CategoryIcon from "@mui/icons-material/Category";
import { Link } from "react-router";
import { useAppContext } from "../AppProvider";
import { useGenres } from "../hooks/useHook";
import { CircularProgress, Typography } from "@mui/material";

export default function SideBar() {
  const { sideBarOpen, setSideBarOpen } = useAppContext();
  const { data, isLoading, isError } = useGenres();

  const toggleDrawer = () => {
    setSideBarOpen(!sideBarOpen);
  };

  const DrawerList = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={toggleDrawer}
      onKeyDown={toggleDrawer}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" color="text.secondary">
          Categories
        </Typography>
      </Box>
      <List>
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/category/popular">
            <ListItemIcon>
              <LocalMoviesIcon />
            </ListItemIcon>
            <ListItemText primary="Popular" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/category/top_rated">
            <ListItemIcon>
              <StarIcon />
            </ListItemIcon>
            <ListItemText primary="Top Rated" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/category/trending">
            <ListItemIcon>
              <TrendingUpIcon />
            </ListItemIcon>
            <ListItemText primary="Trending" />
          </ListItemButton>
        </ListItem>
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" color="text.secondary">
          Genres
        </Typography>
      </Box>
      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
          <CircularProgress size={24} />
        </Box>
      )}
      {isError && (
        <Box sx={{ p: 2 }}>
          <Typography color="error">Failed to load genres</Typography>
        </Box>
      )}
      <List>
        {data?.genres.map((genre) => (
          <ListItem key={genre.id} disablePadding>
            <ListItemButton component={Link} to={`/genre/${genre.id}`}>
              <ListItemIcon>
                <CategoryIcon />
              </ListItemIcon>
              <ListItemText primary={genre.name} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Drawer open={sideBarOpen} onClose={toggleDrawer}>
      {DrawerList}
    </Drawer>
  );
}
