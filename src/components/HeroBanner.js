import React from 'react';
import { Box, Container, Typography, TextField, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import styled from 'styled-components';

const HeroWrapper = styled(Box)`
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  padding: 60px 0;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 60px;
`;

const LeftSection = styled(Box)`
  flex: 1;
`;

const Badge = styled(Box)`
  background-color: #fff3cd;
  color: #856404;
  padding: 8px 16px;
  border-radius: 20px;
  display: inline-block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 20px;
`;

const Headline = styled(Typography)`
  font-size: 56px;
  font-weight: 700;
  color: #1b5e20;
  line-height: 1.2;
  margin-bottom: 20px;
`;

const Subheadline = styled(Typography)`
  font-size: 20px;
  color: #558b2f;
  margin-bottom: 30px;
`;

const EmailForm = styled(Box)`
  display: flex;
  gap: 12px;
  max-width: 500px;
`;

const EmailInput = styled(TextField)`
  flex: 1;
  
  .MuiOutlinedInput-root {
    background-color: #fff;
    border-radius: 8px;
    
    fieldset {
      border: 1px solid #e0e0e0;
    }
    
    &:hover fieldset {
      border-color: #8bc34a;
    }
    
    &.Mui-focused fieldset {
      border-color: #8bc34a;
    }
  }
`;

const SubscribeButton = styled(Button)`
  background-color: #8bc34a !important;
  color: #fff !important;
  padding: 12px 32px !important;
  border-radius: 8px !important;
  text-transform: none !important;
  font-weight: 600 !important;
  font-size: 16px !important;
  
  &:hover {
    background-color: #7cb342 !important;
  }
`;

const RightSection = styled(Box)`
  flex: 1;
  display: flex;
  gap: 20px;
`;

const PromoCard = styled(Box)`
  background-color: #fff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  flex: 1;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-8px);
  }
`;

const DiscountBadge = styled(Box)`
  background-color: #ff6b6b;
  color: #fff;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
`;

const DiscountText = styled(Typography)`
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
`;

const OffText = styled(Typography)`
  font-size: 14px;
  font-weight: 500;
`;

const PromoTitle = styled(Typography)`
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
`;

const PromoDescription = styled(Typography)`
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
  line-height: 1.6;
`;

const ShopButton = styled(Button)`
  background-color: #8bc34a !important;
  color: #fff !important;
  padding: 10px 24px !important;
  border-radius: 8px !important;
  text-transform: none !important;
  font-weight: 600 !important;
  
  &:hover {
    background-color: #7cb342 !important;
  }
`;

const DeliveryCard = styled(PromoCard)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
`;

const DeliveryTitle = styled(Typography)`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 12px;
`;

const DeliveryDescription = styled(Typography)`
  font-size: 14px;
  margin-bottom: 20px;
  line-height: 1.6;
  opacity: 0.9;
`;

const HeroBanner = () => {
  return (
    <HeroWrapper>
      <Container maxWidth="xl">
        <HeroContent>
          <LeftSection>
            <Badge>Don't miss our daily amazing deals.</Badge>
            <Headline>
              Save up to 60% off on your first order
            </Headline>
            <EmailForm>
              <EmailInput
                placeholder="Enter your email address"
                variant="outlined"
                size="medium"
              />
              <SubscribeButton endIcon={<ArrowForward />}>
                Subscribe
              </SubscribeButton>
            </EmailForm>
          </LeftSection>
          
          <RightSection>
            <PromoCard>
              <DiscountBadge>
                <DiscountText>60%</DiscountText>
                <OffText>off</OffText>
              </DiscountBadge>
              <PromoTitle>Eco-Friendly Plates</PromoTitle>
              <PromoDescription>
                Save up to 60% off on your first order
              </PromoDescription>
              <ShopButton endIcon={<ArrowForward />}>
                Order Now
              </ShopButton>
            </PromoCard>
            
            <DeliveryCard>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                }}
              >
                <Typography fontSize="32px">🚚</Typography>
              </Box>
              <DeliveryTitle>Free delivery</DeliveryTitle>
              <DeliveryDescription>
                Free delivery over $50. Shop $50 product and get free delivery anywhere.
              </DeliveryDescription>
              <ShopButton
                sx={{
                  backgroundColor: '#fff !important',
                  color: '#667eea !important',
                  '&:hover': {
                    backgroundColor: '#f5f5f5 !important',
                  },
                }}
                endIcon={<ArrowForward />}
              >
                Shop Now
              </ShopButton>
            </DeliveryCard>
          </RightSection>
        </HeroContent>
      </Container>
    </HeroWrapper>
  );
};

export default HeroBanner;
