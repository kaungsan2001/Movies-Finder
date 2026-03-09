import { BrowserRouter, Routes, Route } from "react-router";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useAppContext } from "./AppProvider";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import MovieDetail from "./pages/MovieDetail";
import SearchPage from "./pages/SearchPage";
import PersonDetail from "./pages/PersonDetail";

export default function App() {
  const { theme } = useAppContext();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="category/:type" element={<CategoryPage />} />
            <Route path="genre/:id" element={<CategoryPage />} />
            <Route path="movie/:id" element={<MovieDetail />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="person/:id" element={<PersonDetail />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
