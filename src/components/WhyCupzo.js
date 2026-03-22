import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { LocalShipping, AttachMoney, CreditCard, Autorenew } from '@mui/icons-material';
import styled from 'styled-components';

const SectionWrapper = styled(Box)`
  padding: 60px 0;
  background-color: #fff;
`;

const SectionTitle = styled(Typography)`
  font-size: 32px;
  font-weight: 700;
  color: #333;
  text-align: center;
  margin-bottom: 50px;
`;

const FeaturesGrid = styled(Box)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
`;

const FeatureCard = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 32px 24px;
  border-radius: 16px;
  background-color: #fafafa;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #e8f5e9;
    transform: translateY(-8px);
    box-shadow: 0 8px 24px rgba(139, 195, 74, 0.15);
  }
`;

const IconWrapper = styled(Box)`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(139, 195, 74, 0.3);
  
  svg {
    font-size: 40px;
    color: #fff;
  }
`;

const FeatureTitle = styled(Typography)`
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
`;

const FeatureDescription = styled(Typography)`
  font-size: 14px;
  color: #666;
  line-height: 1.6;
`;

const features = [
  {
    id: 1,
    icon: <AttachMoney />,
    title: 'Best Prices & Deals',
    description: "Don't miss our daily amazing deals and prices"
  },
  {
    id: 2,
    icon: <Autorenew />,
    title: 'Refundable',
    description: 'If your items have damage we agree to refund it'
  },
  {
    id: 3,
    icon: <LocalShipping />,
    title: 'Free delivery',
    description: 'Do purchase over $50 and get free delivery anywhere'
  },
];

const WhyCupzo = () => {
  return (
    <SectionWrapper>
      <Container maxWidth="xl">
        <SectionTitle>Why Cupzo ?</SectionTitle>
        <FeaturesGrid>
          {features.map((feature) => (
            <FeatureCard key={feature.id}>
              <IconWrapper>{feature.icon}</IconWrapper>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </Container>
    </SectionWrapper>
  );
};

export default WhyCupzo;
