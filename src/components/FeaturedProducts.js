import React, { useRef } from 'react';
import { Box, Container, Typography, Rating, Button } from '@mui/material';
import { ChevronLeft, ChevronRight, Add } from '@mui/icons-material';
import styled from 'styled-components';

const SectionWrapper = styled(Box)`
  padding: 60px 0;
  background-color: #fafafa;
`;

const SectionHeader = styled(Box)`
  margin-bottom: 40px;
`;

const SectionTitle = styled(Typography)`
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin-bottom: 20px;
`;

const TabsWrapper = styled(Box)`
  display: flex;
  gap: 32px;
  border-bottom: 2px solid #f0f0f0;
  flex-wrap: wrap;
`;

const Tab = styled(Typography)`
  font-size: 16px;
  font-weight: ${props => props.active === 'true' ? '600' : '400'};
  color: ${props => props.active === 'true' ? '#8bc34a' : '#666'};
  padding-bottom: 12px;
  border-bottom: ${props => props.active === 'true' ? '3px solid #8bc34a' : '3px solid transparent'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    color: #8bc34a;
  }
`;

const CarouselContainer = styled(Box)`
  position: relative;
`;

const CarouselWrapper = styled(Box)`
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 20px 0;
  
  &::-webkit-scrollbar {
    display: none;
  }
  
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const ProductCard = styled(Box)`
  min-width: 240px;
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

const ProductImageWrapper = styled(Box)`
  width: 100%;
  height: 200px;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ProductImagePlaceholder = styled(Box)`
  font-size: 64px;
`;

const ProductInfo = styled(Box)`
  padding: 16px;
`;

const ProductCategory = styled(Typography)`
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
  text-transform: capitalize;
`;

const ProductName = styled(Typography)`
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const RatingWrapper = styled(Box)`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 12px;
`;

const PriceWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const PriceContainer = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CurrentPrice = styled(Typography)`
  font-size: 20px;
  font-weight: 700;
  color: #333;
`;

const OriginalPrice = styled(Typography)`
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
`;

const AddButton = styled(Button)`
  min-width: auto !important;
  width: 36px !important;
  height: 36px !important;
  border-radius: 8px !important;
  background-color: #e8f5e9 !important;
  color: #8bc34a !important;
  padding: 0 !important;
  
  &:hover {
    background-color: #8bc34a !important;
    color: #fff !important;
  }
`;

const NavButton = styled(Box)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  z-index: 10;
  transition: all 0.3s ease;
  
  ${props => props.direction === 'left' ? 'left: -22px;' : 'right: -22px;'}
  
  &:hover {
    background-color: #8bc34a;
    color: #fff;
    box-shadow: 0 4px 16px rgba(139, 195, 74, 0.4);
  }
  
  svg {
    font-size: 24px;
  }
`;

const products = [
  { id: 1, category: 'Disposable Cups', name: 'Recyclable kraft paper cups', price: 2, originalPrice: 3.99, rating: 4, icon: '🥤' },
  { id: 2, category: 'Party Package', name: 'Birthday caps (baby theme)', price: 2, originalPrice: 3.99, rating: 4, icon: '🎂' },
  { id: 3, category: 'Container Box', name: 'Plastic transparent food box', price: 2, originalPrice: 3.99, rating: 4, icon: '📦' },
  { id: 4, category: 'Butter Papers', name: 'Brown butter paper sheets', price: 2, originalPrice: 3.99, rating: 4, icon: '📄' },
  { id: 5, category: 'Eco-Friendly Plastics', name: 'Lightweight eco plastic cup', price: 2, originalPrice: 3.99, rating: 4, icon: '♻️' },
  { id: 6, category: 'Disposable Cups', name: 'Recyclable kraft paper cups', price: 2, originalPrice: 3.99, rating: 4, icon: '🥤' },
  { id: 7, category: 'Party Package', name: 'Birthday caps (baby theme)', price: 2, originalPrice: 3.99, rating: 4, icon: '🎉' },
];

const tabs = [
  'All',
  'Disposable Cups',
  'Bio Plastic Items',
  'Eco Friendly Plastic',
  'Eco Friendly Papers',
  'Party Package',
  'Container Box',
  'Butter Sheets',
];

const FeaturedProducts = () => {
  const carouselRef = useRef(null);
  const [activeTab, setActiveTab] = React.useState('All');

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 520;
      carouselRef.current.scrollLeft += direction === 'left' ? -scrollAmount : scrollAmount;
    }
  };

  return (
    <SectionWrapper>
      <Container maxWidth="xl">
        <SectionHeader>
          <SectionTitle>Featured Products</SectionTitle>
          <TabsWrapper>
            {tabs.map((tab) => (
              <Tab
                key={tab}
                active={(activeTab === tab).toString()}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </Tab>
            ))}
          </TabsWrapper>
        </SectionHeader>

        <CarouselContainer>
          <NavButton direction="left" onClick={() => scroll('left')}>
            <ChevronLeft />
          </NavButton>
          
          <CarouselWrapper ref={carouselRef}>
            {products.map((product) => (
              <ProductCard key={product.id}>
                <ProductImageWrapper>
                  <ProductImagePlaceholder>{product.icon}</ProductImagePlaceholder>
                </ProductImageWrapper>
                <ProductInfo>
                  <ProductCategory>{product.category}</ProductCategory>
                  <ProductName>{product.name}</ProductName>
                  <RatingWrapper>
                    <Rating value={product.rating} size="small" readOnly />
                    <Typography fontSize="12px" color="#999">
                      ({product.rating})
                    </Typography>
                  </RatingWrapper>
                  <PriceWrapper>
                    <PriceContainer>
                      <CurrentPrice>${product.price}</CurrentPrice>
                      <OriginalPrice>${product.originalPrice}</OriginalPrice>
                    </PriceContainer>
                    <AddButton>
                      <Add />
                    </AddButton>
                  </PriceWrapper>
                </ProductInfo>
              </ProductCard>
            ))}
          </CarouselWrapper>
          
          <NavButton direction="right" onClick={() => scroll('right')}>
            <ChevronRight />
          </NavButton>
        </CarouselContainer>
      </Container>
    </SectionWrapper>
  );
};

export default FeaturedProducts;
