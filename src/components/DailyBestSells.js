import React, { useState } from 'react';
import { Box, Container, Typography, Rating, Button, LinearProgress } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import styled from 'styled-components';

const SectionWrapper = styled(Box)`
  padding: 60px 0;
  background-color: #fff;
`;

const SectionHeader = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
`;

const SectionTitle = styled(Typography)`
  font-size: 32px;
  font-weight: 700;
  color: #333;
`;

const TabsWrapper = styled(Box)`
  display: flex;
  gap: 32px;
`;

const Tab = styled(Typography)`
  font-size: 16px;
  font-weight: ${props => props.active === 'true' ? '600' : '400'};
  color: ${props => props.active === 'true' ? '#8bc34a' : '#666'};
  padding-bottom: 8px;
  border-bottom: ${props => props.active === 'true' ? '3px solid #8bc34a' : '3px solid transparent'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    color: #8bc34a;
  }
`;

const ProductGrid = styled(Box)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
`;

const ProductCard = styled(Box)`
  background-color: #fff;
  border-radius: 12px;
  border: 1px solid #f0f0f0;
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #8bc34a;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);
  }
`;

const SaveBadge = styled(Box)`
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: #ff6b6b;
  color: #fff;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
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

const ProductImagePlaceholder = styled(Box)`
  font-size: 64px;
`;

const ProductInfo = styled(Box)`
  padding: 20px;
`;

const ProductCategory = styled(Typography)`
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
  text-transform: capitalize;
`;

const ProductName = styled(Typography)`
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  line-height: 1.4;
`;

const RatingWrapper = styled(Box)`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
`;

const ByText = styled(Typography)`
  font-size: 12px;
  color: #999;
  margin-bottom: 12px;
`;

const PriceContainer = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
`;

const CurrentPrice = styled(Typography)`
  font-size: 24px;
  font-weight: 700;
  color: #333;
`;

const OriginalPrice = styled(Typography)`
  font-size: 16px;
  color: #999;
  text-decoration: line-through;
`;

const ProgressWrapper = styled(Box)`
  margin-bottom: 16px;
`;

const ProgressBar = styled(LinearProgress)`
  height: 8px !important;
  border-radius: 4px !important;
  background-color: #f0f0f0 !important;
  
  .MuiLinearProgress-bar {
    background-color: #8bc34a !important;
    border-radius: 4px !important;
  }
`;

const SoldText = styled(Typography)`
  font-size: 12px;
  color: #666;
  margin-top: 8px;
`;

const AddToCartButton = styled(Button)`
  width: 100% !important;
  background-color: #e8f5e9 !important;
  color: #8bc34a !important;
  padding: 12px !important;
  border-radius: 8px !important;
  text-transform: none !important;
  font-weight: 600 !important;
  
  &:hover {
    background-color: #8bc34a !important;
    color: #fff !important;
  }
`;

const products = [
  { id: 1, category: 'Party Package', name: 'Tissue papers', price: 20, originalPrice: 25, rating: 4, sold: 20, total: 50, save: 10, icon: '🧻' },
  { id: 2, category: 'Party Package', name: 'Paper plates', price: 20, originalPrice: 25, rating: 4, sold: 20, total: 50, save: 4, icon: '🍽️' },
  { id: 3, category: 'Coffe & teas', name: 'Disposable spoons', price: 20, originalPrice: 25, rating: 4, sold: 20, total: 50, save: 8, icon: '🥄' },
  { id: 4, category: 'Coffe & teas', name: 'Confetti balloons', price: 20, originalPrice: 25, rating: 4, sold: 20, total: 50, save: 8, icon: '🎈' },
];

const tabs = ['Daily Best Sells', 'Featured', 'Popular', 'New'];

const DailyBestSells = () => {
  const [activeTab, setActiveTab] = useState('Daily Best Sells');

  return (
    <SectionWrapper>
      <Container maxWidth="xl">
        <SectionHeader>
          <SectionTitle>Daily Best Sells</SectionTitle>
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

        <ProductGrid>
          {products.map((product) => (
            <ProductCard key={product.id}>
              <ProductImageWrapper>
                <SaveBadge>Save {product.save}%</SaveBadge>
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
                <ByText>By Mr.food</ByText>
                <PriceContainer>
                  <CurrentPrice>${product.price}</CurrentPrice>
                  <OriginalPrice>${product.originalPrice}</OriginalPrice>
                </PriceContainer>
                <ProgressWrapper>
                  <ProgressBar 
                    variant="determinate" 
                    value={(product.sold / product.total) * 100} 
                  />
                  <SoldText>Sold: {product.sold}/{product.total}</SoldText>
                </ProgressWrapper>
                <AddToCartButton startIcon={<ShoppingCart />}>
                  Add to cart
                </AddToCartButton>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductGrid>
      </Container>
    </SectionWrapper>
  );
};

export default DailyBestSells;
