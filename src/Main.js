import React from "react";
import { Box } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import ExploreCategories from "./components/ExploreCategories";
import FeaturedProducts from "./components/FeaturedProducts";
import DailyBestSells from "./components/DailyBestSells";
import MemberRegistration from "./components/MemberRegistration";
import TopSells from "./components/TopSells";
import WhyCupzo from "./components/WhyCupzo";
import Footer from "./components/Footer";

const theme = createTheme({
  palette: {
    primary: {
      main: "#8bc34a",
    },
    secondary: {
      main: "#2d5016",
    },
  },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ backgroundColor: "#fff" }}>
        <Header />
        <HeroBanner />
        <ExploreCategories />
        <FeaturedProducts />
        <DailyBestSells />
        <MemberRegistration />
        <TopSells />
        <WhyCupzo />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
