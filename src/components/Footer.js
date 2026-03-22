import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import styled from 'styled-components';

const FooterWrapper = styled(Box)`
  background-color: #1a1a1a;
  color: #fff;
  padding: 60px 0 20px;
`;

const FooterContent = styled(Box)`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 40px;
  
  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FooterSection = styled(Box)`
  display: flex;
  flex-direction: column;
`;

const Logo = styled(Typography)`
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 16px;
  
  span {
    color: #8bc34a;
  }
`;

const Tagline = styled(Typography)`
  font-size: 14px;
  color: #8bc34a;
  margin-bottom: 20px;
`;

const ContactInfo = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ContactItem = styled(Typography)`
  font-size: 14px;
  color: #999;
  line-height: 1.6;
  
  strong {
    color: #fff;
    font-weight: 500;
  }
`;

const SectionTitle = styled(Typography)`
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 20px;
`;

const LinkList = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FooterLink = styled(Typography)`
  font-size: 14px;
  color: #999;
  cursor: pointer;
  transition: color 0.3s ease;
  
  &:hover {
    color: #8bc34a;
  }
`;

const Copyright = styled(Box)`
  padding-top: 32px;
  border-top: 1px solid #333;
  text-align: center;
`;

const CopyrightText = styled(Typography)`
  font-size: 14px;
  color: #666;
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <Container maxWidth="xl">
        <FooterContent>
          <FooterSection>
            <Logo>
              Cup<span>zo</span>
            </Logo>
            <Tagline>ECO Friendly</Tagline>
            <ContactInfo>
              <ContactItem>
                <strong>Address:</strong> 1762 School House Road
              </ContactItem>
              <ContactItem>
                <strong>Call Us:</strong> 1233-777
              </ContactItem>
              <ContactItem>
                <strong>Email:</strong> groceyish@contact.com
              </ContactItem>
              <ContactItem>
                <strong>Work hours:</strong> 8:00 - 20:00, Sunday - Thursday
              </ContactItem>
            </ContactInfo>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Account</SectionTitle>
            <LinkList>
              <FooterLink>Wishlist</FooterLink>
              <FooterLink>Cart</FooterLink>
              <FooterLink>Track Order</FooterLink>
              <FooterLink>Shipping Details</FooterLink>
            </LinkList>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Useful links</SectionTitle>
            <LinkList>
              <FooterLink>About Us</FooterLink>
              <FooterLink>Contact</FooterLink>
              <FooterLink>Hot deals</FooterLink>
              <FooterLink>Promotions</FooterLink>
              <FooterLink>New products</FooterLink>
            </LinkList>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Help Center</SectionTitle>
            <LinkList>
              <FooterLink>Payments</FooterLink>
              <FooterLink>Refund</FooterLink>
              <FooterLink>Checkout</FooterLink>
              <FooterLink>Shipping</FooterLink>
              <FooterLink>Q&A</FooterLink>
              <FooterLink>Privacy Policy</FooterLink>
            </LinkList>
          </FooterSection>
        </FooterContent>

        <Copyright>
          <CopyrightText>© 2026, All rights reserved</CopyrightText>
        </Copyright>
      </Container>
    </FooterWrapper>
  );
};

export default Footer;
