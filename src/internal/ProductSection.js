import React, { useState } from "react";
import styled from "styled-components";
import { Button, IconButton, Rating } from "@mui/material";
import {
  FavoriteBorder,
  Favorite,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(180deg, #eaf4ff 0%, #f4feff 62.98%, #fff6e5 100%);
  font-family: "Poppins", sans-serif;
`;

const SectionContainer = styled.section`
  padding: 60px 5%;
  background: linear-gradient(180deg, #EAF4FF 0%, #F4FEFF 62.98%, #FFF6E5 100%);
  margin-bottom: 0;

  @media (max-width: 768px) {
    padding: 40px 5%;
  }
`;

const SectionHeader = styled.div`
  margin-bottom: 40px;

  @media (max-width: 768px) {
    margin-bottom: 30px;
  }
`;

const SectionTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 24px 0;

  @media (max-width: 768px) {
    font-size: 24px;
    margin-bottom: 20px;
  }
`;

const FilterTabs = styled.div`
  display: flex;
  gap: 32px;
  align-items: center;
  flex-wrap: wrap;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 2px;

  @media (max-width: 768px) {
    gap: 20px;
    overflow-x: auto;
    padding-bottom: 2px;
    -webkit-overflow-scrolling: touch;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const FilterTab = styled.button`
  background: none;
  border: none;
  color: ${(props) => (props.active ? "#1A1A1A" : "#6B7280")};
  font-size: 15px;
  font-weight: ${(props) => (props.active ? "600" : "400")};
  cursor: pointer;
  padding: 0 0 12px 0;
  position: relative;
  transition: all 0.3s ease;
  white-space: nowrap;
  font-family: "Poppins", sans-serif;

  &:hover {
    color: #1a1a1a;
  }

  ${(props) =>
    props.active &&
    `
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      right: 0;
      height: 2px;
      background: #1A1A1A;
    }
  `}
`;

const ProductGridWrapper = styled.div`
  position: relative;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 24px;

  @media (max-width: 1400px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`;

const NavigationButton = styled(IconButton)`
  && {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    ${(props) =>
      props.direction === "left" ? "left: -20px;" : "right: -20px;"}
    background: white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    width: 40px;
    height: 40px;
    z-index: 10;

    &:hover {
      background: #f9fafb;
    }

    @media (max-width: 1024px) {
      display: none;
    }
  }
`;

const ProductCard = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;

  &:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transform: translateY(-4px);
    border-color: #d1d5db;
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const ProductImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 1;
  background: #f9fafb;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  overflow: hidden;
  position: relative;
`;

const ProductImage = styled.img`
  width: 85%;
  height: 85%;
  object-fit: contain;
`;

const ProductCategory = styled.div`
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 4px;
  font-weight: 400;
`;

const ProductName = styled.h3`
  font-size: 15px;
  font-weight: 500;
  color: #1f2937;
  margin: 0 0 8px 0;
  line-height: 1.4;
  min-height: 42px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 768px) {
    font-size: 14px;
    min-height: 40px;
  }
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
`;

const ReviewCount = styled.span`
  font-size: 13px;
  color: #6b7280;
  font-weight: 400;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CurrentPrice = styled.span`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const OriginalPrice = styled.span`
  font-size: 15px;
  color: #9ca3af;
  text-decoration: line-through;
  font-weight: 400;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const AddButton = styled(Button)`
  && {
    background: #ffb524;
    color: white;
    font-weight: 600;
    padding: 10px 24px;
    border-radius: 8px;
    text-transform: capitalize;
    font-size: 14px;
    font-family: "Poppins", sans-serif;
    transition: all 0.3s ease;
    box-shadow: none;

    &:hover {
      background: #ffa500;
      box-shadow: 0 4px 12px rgba(255, 181, 36, 0.3);
      transform: translateY(-1px);
    }

    svg {
      margin-right: 6px;
      font-size: 18px;
    }

    @media (max-width: 768px) {
      padding: 8px 16px;
      font-size: 13px;
    }
  }
`;

const FavoriteButton = styled(IconButton)`
  && {
    position: absolute;
    top: 20px;
    right: 20px;
    background: white;
    width: 36px;
    height: 36px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    z-index: 5;

    &:hover {
      background: #fef3f2;
    }

    svg {
      font-size: 20px;
    }

    @media (max-width: 768px) {
      top: 16px;
      right: 16px;
      width: 32px;
      height: 32px;

      svg {
        font-size: 18px;
      }
    }
  }
`;

function ProductCardItem({ product, onAddToCart, onToggleFavorite }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    onToggleFavorite(product.id);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product.id);
  };

  const handleCardClick = () => {
    console.log("Product clicked:", product.name);
  };

  return (
    <ProductCard onClick={handleCardClick}>
      <FavoriteButton onClick={handleFavoriteClick}>
        {isFavorite ? (
          <Favorite sx={{ color: "#EF4444" }} />
        ) : (
          <FavoriteBorder sx={{ color: "#9CA3AF" }} />
        )}
      </FavoriteButton>

      <ProductImageWrapper>
        <ProductImage src={product.image} alt={product.name} />
      </ProductImageWrapper>

      <ProductCategory>{product.category}</ProductCategory>
      <ProductName>{product.name}</ProductName>

      <RatingContainer>
        <Rating
          value={product.rating}
          readOnly
          size="small"
          sx={{
            "& .MuiRating-iconFilled": {
              color: "#FFB524",
            },
            "& .MuiRating-iconEmpty": {
              color: "#E5E7EB",
            },
            fontSize: "16px",
          }}
        />
        <ReviewCount>({product.reviews})</ReviewCount>
      </RatingContainer>

      <PriceRow>
        <PriceContainer>
          <CurrentPrice>${product.price}</CurrentPrice>
          <OriginalPrice>${product.originalPrice}</OriginalPrice>
        </PriceContainer>
      </PriceRow>

      <AddButton onClick={handleAddToCart}>
        <ShoppingCart />
        Add
      </AddButton>
    </ProductCard>
  );
}

function ProductSectionComponent({ title, products, filters }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    console.log("Filter selected:", filterId);
  };

  const handleAddToCart = (productId) => {
    console.log("Added to cart:", productId);
  };

  const handleToggleFavorite = (productId) => {
    console.log("Toggled favorite:", productId);
  };

  const scrollLeft = () => {
    console.log("Scroll left");
  };

  const scrollRight = () => {
    console.log("Scroll right");
  };

  return (
    <SectionContainer>
      <SectionHeader>
        <SectionTitle>{title}</SectionTitle>
        <FilterTabs>
          {filters.map((filter) => (
            <FilterTab
              key={filter.id}
              active={activeFilter === filter.id}
              onClick={() => handleFilterClick(filter.id)}
            >
              {filter.label}
            </FilterTab>
          ))}
        </FilterTabs>
      </SectionHeader>

      <ProductGridWrapper>
        <NavigationButton direction="left" onClick={scrollLeft}>
          <ChevronLeft />
        </NavigationButton>

        <ProductGrid>
          {products.map((product) => (
            <ProductCardItem
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </ProductGrid>

        <NavigationButton direction="right" onClick={scrollRight}>
          <ChevronRight />
        </NavigationButton>
      </ProductGridWrapper>
    </SectionContainer>
  );
}

function App() {
  const filters = [
    { id: "all", label: "All" },
    { id: "paper", label: "Paper cups" },
    { id: "white", label: "White disposable cups" },
    { id: "premium", label: "Premium thick paper cups" },
    { id: "eco", label: "Eco-friendly paper cups" },
    { id: "matte", label: "Matte finish paper cups" },
    { id: "polka", label: "Polka dot cups" },
  ];

  const productsSection1 = [
    {
      id: 1,
      category: "Disposable Cups",
      name: "Recyclable kraft paper cups",
      price: 2,
      originalPrice: 3.99,
      rating: 4,
      reviews: 4,
      image:
        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"%3E%3Cdefs%3E%3ClinearGradient id="cupGrad1" x1="0" y1="0" x2="0" y2="1"%3E%3Cstop offset="0%25" style="stop-color:%23D2691E"/%3E%3Cstop offset="100%25" style="stop-color:%23CD853F"/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg transform="translate(0, 20)"%3E%3Crect x="90" y="80" width="120" height="240" rx="12" fill="url(%23cupGrad1)"/%3E%3Cellipse cx="150" cy="80" rx="60" ry="15" fill="%23F4A460"/%3E%3Cpath d="M 90 90 Q 90 85 95 80 L 205 80 Q 210 85 210 90 Z" fill="%23F4A460" opacity="0.5"/%3E%3Crect x="85" y="130" width="130" height="4" fill="%238B4513" opacity="0.3"/%3E%3Crect x="85" y="180" width="130" height="4" fill="%238B4513" opacity="0.3"/%3E%3Crect x="85" y="230" width="130" height="4" fill="%238B4513" opacity="0.3"/%3E%3C/g%3E%3C/svg%3E',
    },
    {
      id: 2,
      category: "Party Package",
      name: "Birthday caps (baby theme)",
      price: 2,
      originalPrice: 3.99,
      rating: 4,
      reviews: 4,
      image:
        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"%3E%3Cdefs%3E%3ClinearGradient id="hatGrad" x1="0" y1="0" x2="1" y2="1"%3E%3Cstop offset="0%25" style="stop-color:%23B4E0F5"/%3E%3Cstop offset="100%25" style="stop-color:%23E0F2FE"/%3E%3C/linearGradient%3E%3ClinearGradient id="hatGrad2" x1="0" y1="0" x2="1" y2="1"%3E%3Cstop offset="0%25" style="stop-color:%23FFF"/%3E%3Cstop offset="100%25" style="stop-color:%23F0F0F0"/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg transform="translate(30, 40)"%3E%3Cpath d="M 70 50 L 120 280 L 20 280 Z" fill="url(%23hatGrad)"/%3E%3Ccircle cx="70" cy="45" r="25" fill="%2360A5FA"/%3E%3Cpolyline points="55,100 60,110 65,100 70,115 75,100 80,110 85,100" fill="none" stroke="%23FFF" stroke-width="3"/%3E%3Ccircle cx="50" cy="140" r="6" fill="%23FFD700"/%3E%3Ccircle cx="90" cy="160" r="6" fill="%2360A5FA"/%3E%3Ccircle cx="70" cy="180" r="6" fill="%23FF6B9D"/%3E%3C/g%3E%3Cg transform="translate(160, 40)"%3E%3Cpath d="M 70 50 L 120 280 L 20 280 Z" fill="url(%23hatGrad2)"/%3E%3Ccircle cx="70" cy="45" r="25" fill="%23E5E7EB"/%3E%3Ccircle cx="50" cy="120" r="4" fill="%23FFB524" opacity="0.6"/%3E%3Ccircle cx="90" cy="140" r="4" fill="%23FFB524" opacity="0.6"/%3E%3Ccircle cx="70" cy="160" r="4" fill="%23FFB524" opacity="0.6"/%3E%3Ccircle cx="55" cy="180" r="4" fill="%23FFB524" opacity="0.6"/%3E%3Ccircle cx="85" cy="200" r="4" fill="%23FFB524" opacity="0.6"/%3E%3C/g%3E%3C/svg%3E',
    },
    {
      id: 3,
      category: "Container Box",
      name: "Plastic transparent food box",
      price: 2,
      originalPrice: 3.99,
      rating: 4,
      reviews: 4,
      image:
        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"%3E%3Cdefs%3E%3ClinearGradient id="containerGrad" x1="0" y1="0" x2="0" y2="1"%3E%3Cstop offset="0%25" style="stop-color:%23F0F0F0"/%3E%3Cstop offset="100%25" style="stop-color:%23FAFAFA"/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg transform="translate(40, 60)"%3E%3Crect x="20" y="80" width="180" height="200" rx="15" fill="url(%23containerGrad)" stroke="%23D1D5DB" stroke-width="3"/%3E%3Crect x="20" y="60" width="180" height="25" rx="15" fill="%23E5E7EB"/%3E%3Cellipse cx="100" cy="140" rx="25" ry="18" fill="%23FF6347" opacity="0.6"/%3E%3Cellipse cx="130" cy="160" rx="20" ry="15" fill="%2332CD32" opacity="0.6"/%3E%3Cellipse cx="70" cy="165" rx="18" ry="14" fill="%23FFD700" opacity="0.6"/%3E%3Cellipse cx="110" cy="190" rx="22" ry="16" fill="%23FF6347" opacity="0.6"/%3E%3Cellipse cx="140" cy="200" rx="18" ry="14" fill="%2332CD32" opacity="0.6"/%3E%3Cellipse cx="80" cy="210" rx="20" ry="15" fill="%23FFD700" opacity="0.6"/%3E%3C/g%3E%3C/svg%3E',
    },
    {
      id: 4,
      category: "Butter Papers",
      name: "Brown butter paper sheets",
      price: 2,
      originalPrice: 3.99,
      rating: 4,
      reviews: 4,
      image:
        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"%3E%3Cdefs%3E%3ClinearGradient id="paperGrad" x1="0" y1="0" x2="0" y2="1"%3E%3Cstop offset="0%25" style="stop-color:%23D2B48C"/%3E%3Cstop offset="100%25" style="stop-color:%23C8A882"/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg transform="translate(50, 40)"%3E%3Crect x="0" y="0" width="200" height="320" rx="8" fill="url(%23paperGrad)"/%3E%3Cline x1="10" y1="40" x2="190" y2="40" stroke="%238B7355" stroke-width="2" opacity="0.3"/%3E%3Cline x1="10" y1="80" x2="190" y2="80" stroke="%238B7355" stroke-width="2" opacity="0.3"/%3E%3Cline x1="10" y1="120" x2="190" y2="120" stroke="%238B7355" stroke-width="2" opacity="0.3"/%3E%3Cline x1="10" y1="160" x2="190" y2="160" stroke="%238B7355" stroke-width="2" opacity="0.3"/%3E%3Cline x1="10" y1="200" x2="190" y2="200" stroke="%238B7355" stroke-width="2" opacity="0.3"/%3E%3Cline x1="10" y1="240" x2="190" y2="240" stroke="%238B7355" stroke-width="2" opacity="0.3"/%3E%3Cline x1="10" y1="280" x2="190" y2="280" stroke="%238B7355" stroke-width="2" opacity="0.3"/%3E%3C/g%3E%3C/svg%3E',
    },
    {
      id: 5,
      category: "Eco-Friendly Plastics",
      name: "Lightweight eco plastic cup",
      price: 2,
      originalPrice: 3.99,
      rating: 4,
      reviews: 4,
      image:
        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"%3E%3Cdefs%3E%3ClinearGradient id="ecoGrad" x1="0" y1="0" x2="0" y2="1"%3E%3Cstop offset="0%25" style="stop-color:%23F5F5DC"/%3E%3Cstop offset="100%25" style="stop-color:%23FAFAED"/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg transform="translate(0, 20)"%3E%3Crect x="90" y="80" width="120" height="240" rx="12" fill="url(%23ecoGrad)" opacity="0.95"/%3E%3Cellipse cx="150" cy="80" rx="60" ry="15" fill="%23E8E8D0"/%3E%3Cpath d="M 90 90 Q 90 85 95 80 L 205 80 Q 210 85 210 90 Z" fill="%23E8E8D0" opacity="0.5"/%3E%3Ccircle cx="150" cy="180" r="50" fill="none" stroke="%2310B981" stroke-width="4" stroke-dasharray="8,4"/%3E%3Cpath d="M 130 160 Q 140 150 150 160 Q 160 150 170 160" fill="none" stroke="%2310B981" stroke-width="4"/%3E%3Cpath d="M 150 160 L 150 200 M 130 180 L 170 180" stroke="%2310B981" stroke-width="3"/%3E%3C/g%3E%3C/svg%3E',
    },
  ];

  const productsSection2 = productsSection1; // Same products for second section

  return (
    <AppContainer>
      <ProductSectionComponent
        title="Disposable Cups"
        products={productsSection1}
        filters={filters}
      />
      <ProductSectionComponent
        title="Container Box"
        products={productsSection2}
        filters={filters}
      />
    </AppContainer>
  );
}

export default App;
