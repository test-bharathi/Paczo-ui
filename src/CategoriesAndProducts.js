import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Rating from "@mui/material/Rating";
import IconButton from "@mui/material/IconButton";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import styled from "styled-components";

// Light theme with orange accents
const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#f59e0b" }, // orange for buttons/active
    background: { default: "#ffffff", paper: "#ffffff" },
    text: { primary: "#0f172a", secondary: "#475569" },
  },
});

// ── Category Section ────────────────────────────────────────────────
const CategorySection = styled(Box)`
  background: #ffffff;
  padding: 60px 0 40px;
  color: #0f172a;
`;

const CategoryNav = styled(Box)`
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 32px;
  flex-wrap: wrap;

  span {
    color: #475569;
    font-weight: 500;
    cursor: pointer;
    padding: 6px 12px;
    border-radius: 6px;
    transition: all 0.2s;

    &:hover {
      color: #0f172a;
    }

    &.active {
      color: #f59e0b;
      font-weight: 600;
    }
  }
`;

const CategoryCard = styled(Card)`
  background: ${(props) => props.bg || "#fee2e2"};
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-4px);
  }

  .media {
    height: 120px;
    padding: 16px;
    background: transparent;
  }

  img {
    height: 100%;
    object-fit: contain;
  }

  .title {
    color: #334155;
    font-weight: 600;
    margin: 8px 0 4px;
    font-size: 1.1rem;
  }

  .count {
    color: #475569;
    font-size: 0.9rem;
  }
`;

// ── Products Section ────────────────────────────────────────────────
const ProductsSection = styled(Box)`
  background: #ffffff;
  padding: 0 0 60px;
  color: #0f172a;
`;

const ProductCard = styled(Card)`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.25s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);
  }

  .media {
    height: 160px;
    padding: 16px;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  img {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
  }

  .content {
    padding: 12px 16px;
    text-align: left;
  }

  .category {
    color: #94a3b8;
    font-size: 0.85rem;
    margin-bottom: 4px;
  }

  .name {
    color: #0f172a;
    font-size: 0.95rem;
    font-weight: 500;
    margin-bottom: 4px;
    line-height: 1.3;
  }

  .rating {
    margin-bottom: 8px;
  }

  .price {
    color: #f59e0b;
    font-weight: bold;
    font-size: 1.1rem;
  }

  .old-price {
    color: #94a3b8;
    text-decoration: line-through;
    margin-left: 8px;
    font-size: 0.95rem;
  }

  .add-btn {
    background: #fbbf24;
    color: #0f172a;
    margin-top: 8px;
    font-weight: 600;
    text-transform: none;
    border-radius: 6px;
    padding: 6px 12px;
    font-size: 0.9rem;

    &:hover {
      background: #f59e0b;
    }
  }
`;

// ── Navigation Arrows ───────────────────────────────────────────────
const NavArrows = styled(Box)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 100%;
  display: flex;
  justify-content: space-between;
  pointer-events: none;
  padding: 0 8px;

  .arrow {
    pointer-events: auto;
    background: rgba(255, 255, 255, 0.9);
    color: #94a3b8;
    border-radius: 50%;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    transition: color 0.2s;

    &:hover {
      color: #3b82f6;
    }
  }
`;

function CategoriesAndProducts() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* ── Explore Categories ── */}
      <CategorySection>
        <Container maxWidth="xl">
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ mb: 4, color: "#334155" }}
          >
            Explore Categories
          </Typography>

          <CategoryNav>
            <span className="active">All</span>
            <span>Disposable Cups</span>
            <span>Bio Plastic Items</span>
            <span>Eco-Friendly Plastic</span>
            <span>Eco-Friendly Papers</span>
            <span>Party Package</span>
            <span>Container Box</span>
            <span>Butter Sheets</span>
          </CategoryNav>

          <Box sx={{ position: "relative" }}>
            <Grid container spacing={2} justifyContent="center">
              {[
                {
                  title: "Disposable Cups",
                  items: 20,
                  bg: "#fee2e2",
                  img: "https://thumbs.dreamstime.com/b/stack-red-plastic-party-cups-isolated-white-background-tall-bright-disposable-neatly-piled-together-clean-ready-events-421432651.jpg",
                },
                {
                  title: "Party Package",
                  items: 20,
                  bg: "#e0f2fe",
                  img: "https://images.squarespace-cdn.com/content/v1/59eb9dfd692ebe60a346d3b3/1523282115069-OM54RG6MVWYQT6TEK0CI/Easter+placesetting",
                },
                {
                  title: "Container Box",
                  items: 20,
                  bg: "#f3f4f6",
                  img: "https://www.shutterstock.com/shutterstock/photos/1303944007/display_1500/stock-photo-cooked-spaghetti-on-aluminium-foil-container-1303944007.jpg",
                },
                {
                  title: "butter paper sheets",
                  items: 20,
                  bg: "#fdf2f8",
                  img: "https://delectablecooks.com/wp-content/uploads/2010/09/l1040763.jpg",
                },
                {
                  title: "Eco-Friendly Plastic",
                  items: 20,
                  bg: "#ecfdf5",
                  img: "https://static0.backyardbossimages.com/wordpress/wp-content/uploads/2022/05/shutterstock_1435673987.jpg",
                },
                {
                  title: "Bio Paper & Plastic",
                  items: 20,
                  bg: "#fefce8",
                  img: "https://media.istockphoto.com/id/1222135341/vector/yellow-bin-collection-recycle-bin-and-yellow-plastic-bags-waste-isolated-on-white-bins.jpg?s=1024x1024&w=is&k=20&c=fV6xdibnfSbNXOHQiAbQzkZ5JSqSVDfkzUTZnLB16g0=",
                },
              ].map((cat, i) => (
                <Grid item xs={6} sm={4} md={3} lg={2} key={i}>
                  <CategoryCard bg={cat.bg}>
                    <CardMedia
                      className="media"
                      image={cat.img}
                      alt={cat.title}
                      component="img"
                    />
                    <CardContent>
                      <Typography className="title">{cat.title}</Typography>
                      <Typography className="count">
                        {cat.items} Items
                      </Typography>
                    </CardContent>
                  </CategoryCard>
                </Grid>
              ))}
            </Grid>

            <NavArrows>
              <IconButton className="arrow" size="small">
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>
              <IconButton className="arrow" size="small">
                <ArrowForwardIosIcon fontSize="small" />
              </IconButton>
            </NavArrows>
          </Box>
        </Container>
      </CategorySection>

      {/* ── Featured Products Title ── */}
      <Container maxWidth="xl" sx={{ py: 2 }}>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ color: "#0f172a" }}
        >
          Featured Products
        </Typography>
      </Container>

      {/* ── Products ── */}
      <ProductsSection>
        <Container maxWidth="xl">
          <CategoryNav>
            <span className="active">All</span>
            <span>Disposable Cups</span>
            <span>Bio Plastic Items</span>
            <span>Eco-Friendly Plastic</span>
            <span>Eco-Friendly Papers</span>
            <span>Party Package</span>
            <span>Container Box</span>
            <span>Butter Sheets</span>
          </CategoryNav>

          <Box sx={{ position: "relative" }}>
            <Grid container spacing={2} justifyContent="center">
              {[
                {
                  category: "Disposable Cups",
                  name: "Recyclable kraft paper cups",
                  price: 2,
                  old: 3.99,
                  rating: 5,
                  img: "https://m.media-amazon.com/images/I/91EtV4nQTjL.jpg",
                },
                {
                  category: "Party Package",
                  name: "Birthday caps (baby theme)",
                  price: 2,
                  old: 3.99,
                  rating: 4,
                  img: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/c35ab6c8-6131-466f-924f-40db4d8b7e8e.__CR0,377,5000,3093_PT0_SX970_V1___.jpg",
                },
                {
                  category: "Container Box",
                  name: "Plastic transparent food box",
                  price: 2,
                  old: 3.99,
                  rating: 5,
                  img: "https://www.thermofisher.com/blog/materials/wp-content/uploads/sites/7/2017/01/istock-498400051_saladcontainer-3.jpg",
                },
                {
                  category: "Butter Papers",
                  name: "Brown butter paper sheets",
                  price: 2,
                  old: 3.99,
                  rating: 5,
                  img: "https://m.media-amazon.com/images/I/71Pp1BcQ0HL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
                },
                {
                  category: "Eco-Friendly Plastics",
                  name: "Lightweight eco plastic cup",
                  price: 2,
                  old: 3.99,
                  rating: 4,
                  img: "http://www.wehatetowaste.com/wp-content/uploads/2013/03/Starbucks-reusable-cups2.jpg",
                },
              ].map((prod, i) => (
                <Grid item xs={6} sm={4} md={3} lg={2.4} key={i}>
                  <ProductCard>
                    <CardMedia
                      className="media"
                      image={prod.img}
                      alt={prod.name}
                      component="img"
                    />
                    <CardContent className="content">
                      <Typography className="category">
                        {prod.category}
                      </Typography>
                      <Typography className="name">{prod.name}</Typography>
                      <Rating
                        className="rating"
                        value={prod.rating}
                        precision={0.5}
                        size="small"
                        readOnly
                      />
                      <Box display="flex" alignItems="center">
                        <span className="price">${prod.price}</span>
                        <span className="old-price">
                          ${prod.old.toFixed(2)}
                        </span>
                      </Box>
                      <Button
                        variant="contained"
                        disableElevation
                        className="add-btn"
                        fullWidth
                      >
                        Add
                      </Button>
                    </CardContent>
                  </ProductCard>
                </Grid>
              ))}
            </Grid>

            <NavArrows>
              <IconButton className="arrow" size="small">
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>
              <IconButton className="arrow" size="small">
                <ArrowForwardIosIcon fontSize="small" />
              </IconButton>
            </NavArrows>
          </Box>
        </Container>
      </ProductsSection>
    </ThemeProvider>
  );
}

export default CategoriesAndProducts;
