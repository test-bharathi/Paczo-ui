import React, { useRef } from 'react';
import { Box, Container, Typography } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import styled from 'styled-components';

const SectionWrapper = styled(Box)`
  padding: 60px 0;
  background-color: #fff;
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

const CategoryCard = styled(Box)`
  min-width: 200px;
  height: 220px;
  border-radius: 16px;
  background-color: ${props => props.bgcolor};
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

const CategoryIcon = styled(Box)`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  margin-bottom: 16px;
`;

const CategoryName = styled(Typography)`
  font-size: 16px;
  font-weight: 600;
  color: #333;
  text-align: center;
  margin-bottom: 8px;
`;

const CategoryCount = styled(Typography)`
  font-size: 14px;
  color: #666;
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

const categories = [
  { id: 1, name: 'Disposable Cups', items: 20, bgcolor: '#FFE4E1', icon: '🥤' },
  { id: 2, name: 'Party Package', items: 20, bgcolor: '#E0F4FF', icon: '🎉' },
  { id: 3, name: 'Container Box', items: 20, bgcolor: '#FFF8DC', icon: '📦' },
  { id: 4, name: 'butter paper sheets', items: 20, bgcolor: '#FFD4E5', icon: '📄' },
  { id: 5, name: 'Eco-Friendly Plastic', items: 20, bgcolor: '#E8F5E8', icon: '♻️' },
  { id: 6, name: 'Bio Paper & Plastic', items: 20, bgcolor: '#FFFACD', icon: '🌿' },
  { id: 7, name: 'Disposable Cups', items: 20, bgcolor: '#FFE4E1', icon: '🥤' },
  { id: 8, name: 'Party Package', items: 20, bgcolor: '#E0F4FF', icon: '🎉' },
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

const ExploreCategories = () => {
  const carouselRef = useRef(null);
  const [activeTab, setActiveTab] = React.useState('All');

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 440;
      carouselRef.current.scrollLeft += direction === 'left' ? -scrollAmount : scrollAmount;
    }
  };

  return (
    <SectionWrapper>
      <Container maxWidth="xl">
        <SectionHeader>
          <SectionTitle>Explore Categories</SectionTitle>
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
            {categories.map((category) => (
              <CategoryCard key={category.id} bgcolor={category.bgcolor}>
                <CategoryIcon>{category.icon}</CategoryIcon>
                <CategoryName>{category.name}</CategoryName>
                <CategoryCount>{category.items} Items</CategoryCount>
              </CategoryCard>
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

export default ExploreCategories;
