import React from "react";
import styled from "styled-components";
import {
  LocationOn,
  Phone,
  Email,
  AccessTime,
  Facebook,
  Twitter,
  Instagram,
  YouTube,
} from "@mui/icons-material";

const FooterContainer = styled.footer`
  background: #f8f9fa;
  color: #333;
  padding: 50px 5% 20px;
  margin-top: 0;
  border-top: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 40px 5% 20px;
  }
`;

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 60px;
  margin-bottom: 60px;

  @media (max-width: 968px) {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
`;

const LogoIcon = styled.div`
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #ffd700 0%, #ffa500 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;

const LogoText = styled.div`
  font-size: 28px;
  font-weight: 700;

  span {
    color: #27ae60;
  }
`;

const EcoLabel = styled.div`
  background: #27ae60;
  color: white;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  display: inline-block;
  width: fit-content;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 8px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 13px;
  line-height: 1.6;
  color: #666;

  svg {
    color: #ffb524;
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const SectionTitle = styled.h3`
  font-size: 17px;
  font-weight: 700;
  margin: 0 0 4px 0;
  color: #333;
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const LinkItem = styled.li`
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: #ffb524;
    transform: translateX(4px);
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #e5e7eb;
  padding-top: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.div`
  font-size: 13px;
  color: #666;
`;

const PaymentMethods = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

const PaymentIcon = styled.div`
  width: 50px;
  height: 32px;
  background: white;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 10px;
  color: #2c3e50;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 12px;
`;

const SocialIcon = styled.div`
  width: 38px;
  height: 38px;
  background: ${(props) => props.color || "#FFB524"};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 12px
      ${(props) =>
        props.color ? `${props.color}66` : "rgba(255, 181, 36, 0.4)"};
  }

  svg {
    color: white;
    font-size: 18px;
  }
`;

function Footer() {
  const handleLinkClick = (linkName) => {
    console.log("Footer link clicked:", linkName);
  };

  const handleSocialClick = (platform) => {
    console.log("Social media clicked:", platform);
  };

  return (
    <FooterContainer>
      <FooterTop>
        <FooterSection>
          <Logo>
            <LogoIcon>🍃</LogoIcon>
            <LogoText>
              Pac<span>zo</span>.in
            </LogoText>
          </Logo>
          <EcoLabel>ECO Friendly</EcoLabel>

          <ContactInfo>
            <ContactItem>
              <LocationOn />
              <span>Address: 1762 School House Road</span>
            </ContactItem>
            <ContactItem>
              <Phone />
              <span>Call Us: 1233-777</span>
            </ContactItem>
            <ContactItem>
              <Email />
              <span>Email: groceyish@contact.com</span>
            </ContactItem>
            <ContactItem>
              <AccessTime />
              <span>Work hours: 8:00 - 20:00, Sunday - Thursday</span>
            </ContactItem>
          </ContactInfo>
        </FooterSection>

        <FooterSection>
          <SectionTitle>Account</SectionTitle>
          <LinkList>
            <LinkItem onClick={() => handleLinkClick("Wishlist")}>
              Wishlist
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Cart")}>Cart</LinkItem>
            <LinkItem onClick={() => handleLinkClick("Track Order")}>
              Track Order
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Shipping Details")}>
              Shipping Details
            </LinkItem>
          </LinkList>
        </FooterSection>

        <FooterSection>
          <SectionTitle>Useful links</SectionTitle>
          <LinkList>
            <LinkItem onClick={() => handleLinkClick("About Us")}>
              About Us
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Contact")}>
              Contact
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Hot deals")}>
              Hot deals
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Promotions")}>
              Promotions
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("New products")}>
              New products
            </LinkItem>
          </LinkList>
        </FooterSection>

        <FooterSection>
          <SectionTitle>Help Center</SectionTitle>
          <LinkList>
            <LinkItem onClick={() => handleLinkClick("Payments")}>
              Payments
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Refund")}>
              Refund
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Checkout")}>
              Checkout
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Shipping")}>
              Shipping
            </LinkItem>
            <LinkItem onClick={() => handleLinkClick("Q&A")}>Q&A</LinkItem>
            <LinkItem onClick={() => handleLinkClick("Privacy Policy")}>
              Privacy Policy
            </LinkItem>
          </LinkList>
        </FooterSection>
      </FooterTop>

      <FooterBottom>
        <Copyright>© 2026, All rights reserved</Copyright>

        <PaymentMethods>
          <PaymentIcon>VISA</PaymentIcon>
          <PaymentIcon style={{ background: "#EB001B" }}>
            <span style={{ color: "white" }}>MC</span>
          </PaymentIcon>
          <PaymentIcon style={{ background: "#0070BA" }}>
            <span style={{ color: "white" }}>PayPal</span>
          </PaymentIcon>
          <PaymentIcon style={{ background: "#00A4E0" }}>
            <span style={{ color: "white" }}>AMEX</span>
          </PaymentIcon>
        </PaymentMethods>

        <SocialLinks>
          <SocialIcon
            color="#3b5998"
            hoverColor="#2d4373"
            onClick={() => handleSocialClick("Facebook")}
          >
            <Facebook />
          </SocialIcon>
          <SocialIcon
            color="#1DA1F2"
            hoverColor="#0d8ddb"
            onClick={() => handleSocialClick("Twitter")}
          >
            <Twitter />
          </SocialIcon>
          <SocialIcon
            color="#E4405F"
            hoverColor="#d62950"
            onClick={() => handleSocialClick("Instagram")}
          >
            <Instagram />
          </SocialIcon>
          <SocialIcon
            color="#FF0000"
            hoverColor="#cc0000"
            onClick={() => handleSocialClick("YouTube")}
          >
            <YouTube />
          </SocialIcon>
        </SocialLinks>
      </FooterBottom>
    </FooterContainer>
  );
}

export default Footer;
