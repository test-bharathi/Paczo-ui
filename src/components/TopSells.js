import React, { useState } from 'react';
import { Box, Container, Typography, Rating } from '@mui/material';
import styled from 'styled-components';

const SectionWrapper = styled(Box)`
  padding: 60px 0;
  background-color: #fafafa;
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
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const ProductCard = styled(Box)`
  background-color: #fff;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  gap: 16px;
  border: 1px solid #f0f0f0;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #8bc34a;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }
`;

const ProductImageWrapper = styled(Box)`
  width: 80px;
  height: 80px;
  background-color: #f5f5f5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ProductImagePlaceholder = styled(Box)`
  font-size: 40px;
`;

const ProductInfo = styled(Box)`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const ProductName = styled(Typography)`
  font-size: 14px;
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

const PriceContainer = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CurrentPrice = styled(Typography)`
  font-size: 18px;
  font-weight: 700;
  color: #333;
`;

const OriginalPrice = styled(Typography)`
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
`;

const products = [
  { id: 1, name: 'LED fairy lights', price: 2, originalPrice: 3.99, rating: 4, icon: '💡' },
  { id: 2, name: 'Cupcake liners', price: 2, originalPrice: 3.99, rating: 4, icon: '🧁' },
  { id: 3, name: 'Orange 1kg', price: 2, originalPrice: 3.99, rating: 4, icon: '🍊' },
  { id: 4, name: 'LED fairy lights', price: 2, originalPrice: 3.99, rating: 4, icon: '💡' },
  { id: 5, name: 'Cupcake liners', price: 2, originalPrice: 3.99, rating: 4, icon: '🧁' },
  { id: 6, name: 'Orange 1kg', price: 2, originalPrice: 3.99, rating: 4, icon: '🍊' },
  { id: 7, name: 'LED fairy lights', price: 2, originalPrice: 3.99, rating: 4, icon: '💡' },
  { id: 8, name: 'Cupcake liners', price: 2, originalPrice: 3.99, rating: 4, icon: '🧁' },
  { id: 9, name: 'Orange 1kg', price: 2, originalPrice: 3.99, rating: 4, icon: '🍊' },
  { id: 10, name: 'LED fairy lights', price: 2, originalPrice: 3.99, rating: 4, icon: '💡' },
  { id: 11, name: 'Cupcake liners', price: 2, originalPrice: 3.99, rating: 4, icon: '🧁' },
  { id: 12, name: 'Orange 1kg', price: 2, originalPrice: 3.99, rating: 4, icon: '🍊' },
];

const tabs = ['Top Sells', 'Top Rated', 'Trending Items', 'Recently Added'];

const TopSells = () => {
  const [activeTab, setActiveTab] = useState('Top Sells');

  return (
    <SectionWrapper>
      <Container maxWidth="xl">
        <SectionHeader>
          <SectionTitle>Top Sells</SectionTitle>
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
                <ProductImagePlaceholder>{product.icon}</ProductImagePlaceholder>
              </ProductImageWrapper>
              <ProductInfo>
                <ProductName>{product.name}</ProductName>
                <RatingWrapper>
                  <Rating value={product.rating} size="small" readOnly />
                  <Typography fontSize="12px" color="#999">
                    ({product.rating})
                  </Typography>
                </RatingWrapper>
                <PriceContainer>
                  <CurrentPrice>${product.price}</CurrentPrice>
                  <OriginalPrice>${product.originalPrice}</OriginalPrice>
                </PriceContainer>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductGrid>
      </Container>
    </SectionWrapper>
  );
};

export default TopSells;
