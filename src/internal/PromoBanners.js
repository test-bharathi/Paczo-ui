import React from "react";
import styled from "styled-components";
import { Button } from "@mui/material";

const BannersContainer = styled.section`
  padding: 40px 5%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  background: #f8f9fa;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const Banner = styled.div`
  background: ${(props) => props.background};
  border-radius: 16px;
  padding: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  min-height: 260px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 40px 28px;
    flex-direction: column;
    text-align: center;
    gap: 24px;
    min-height: auto;
  }

  @media (max-width: 480px) {
    padding: 32px 20px;
  }
`;

const BannerContent = styled.div`
  flex: 1;
  z-index: 1;
`;

const BannerBadge = styled.div`
  background: ${(props) => props.color || "rgba(255, 255, 255, 0.25)"};
  color: ${(props) => props.textColor || "white"};
  padding: 6px 14px;
  border-radius: 18px;
  font-size: 13px;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 14px;

  @media (max-width: 768px) {
    font-size: 12px;
    padding: 5px 12px;
  }
`;

const BannerTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: ${(props) => props.color || "white"};
  margin: 0 0 12px 0;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 26px;
  }

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

const BannerText = styled.p`
  font-size: 14px;
  color: ${(props) => props.color || "rgba(255, 255, 255, 0.95)"};
  margin: 0 0 20px 0;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const BannerButton = styled(Button)`
  && {
    background: ${(props) => props.bgcolor || "white"};
    color: ${(props) => props.textcolor || "#2C3E50"};
    padding: 12px 28px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 14px;
    text-transform: capitalize;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
    transition: all 0.3s ease;

    &:hover {
      background: ${(props) => props.hoverbg || "#F5F5F5"};
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
    }

    @media (max-width: 768px) {
      padding: 10px 24px;
      font-size: 13px;
    }
  }
`;

const BannerImageWrapper = styled.div`
  width: 220px;
  height: 220px;
  position: relative;
  z-index: 1;
  flex-shrink: 0;

  @media (max-width: 968px) {
    width: 180px;
    height: 180px;
  }

  @media (max-width: 768px) {
    width: 160px;
    height: 160px;
  }
`;

const ModelImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

const PlateImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

function PromoBanners() {
  const handleShopNow = () => {
    console.log("Navigate to shop");
    alert("Redirecting to shop page...");
  };

  const handleOrderNow = () => {
    console.log("Navigate to eco-friendly plates");
    alert("Redirecting to eco-friendly plates...");
  };

  return (
    <BannersContainer>
      <Banner background="linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)">
        <BannerContent>
          <BannerBadge color="rgba(255, 255, 255, 0.2)" textColor="white">
            Free delivery
          </BannerBadge>
          <BannerTitle>Free delivery over $50</BannerTitle>
          <BannerText>
            Shop $50 product and get free delivery anywhere.
          </BannerText>
          <BannerButton
            bgcolor="#FFB524"
            textcolor="white"
            hoverbg="#FFA500"
            onClick={handleShopNow}
          >
            Shop Now →
          </BannerButton>
        </BannerContent>
        <BannerImageWrapper>
          <ModelImage
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 250'%3E%3C!-- Person silhouette holding coffee --%3E%3Cellipse cx='100' cy='50' rx='35' ry='40' fill='%23FFD700'/%3E%3Crect x='75' y='85' width='50' height='80' rx='8' fill='%23FFD700'/%3E%3Crect x='65' y='95' width='15' height='60' rx='7' fill='%23FFC107'/%3E%3Crect x='120' y='95' width='15' height='60' rx='7' fill='%23FFC107'/%3E%3Crect x='80' y='160' width='18' height='60' rx='5' fill='%23F59E0B'/%3E%3Crect x='102' y='160' width='18' height='60' rx='5' fill='%23F59E0B'/%3E%3C!-- Coffee cup in hand --%3E%3Cg transform='translate(40, 100)'%3E%3Crect x='0' y='10' width='30' height='40' rx='4' fill='%23D2691E'/%3E%3Cellipse cx='15' cy='10' rx='15' ry='4' fill='%23CD853F'/%3E%3C/g%3E%3C/svg%3E"
            alt="Free delivery"
          />
        </BannerImageWrapper>
      </Banner>

      <Banner background="linear-gradient(135deg, #FFB524 0%, #FFA500 100%)">
        <BannerContent>
          <BannerBadge color="#DC2626" textColor="white">
            60% off
          </BannerBadge>
          <BannerTitle color="white">Eco Friendly Plates</BannerTitle>
          <BannerText color="rgba(255, 255, 255, 1)">
            Save up to 60% off on your first order
          </BannerText>
          <BannerButton
            bgcolor="#2C3E50"
            textcolor="white"
            hoverbg="#34495E"
            onClick={handleOrderNow}
          >
            Order Now →
          </BannerButton>
        </BannerContent>
        <BannerImageWrapper>
          <PlateImage
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3C!-- Plates and cutlery --%3E%3Cellipse cx='100' cy='100' rx='80' ry='70' fill='%23F5E6D3'/%3E%3Cellipse cx='100' cy='95' rx='70' ry='60' fill='%23FAEBD7'/%3E%3Cpath d='M 70 100 L 130 100' stroke='%23D2B48C' stroke-width='2' opacity='0.3'/%3E%3Cpath d='M 100 70 L 100 130' stroke='%23D2B48C' stroke-width='2' opacity='0.3'/%3E%3C!-- Fork --%3E%3Cg transform='translate(140, 60)'%3E%3Crect x='15' y='0' width='4' height='60' fill='%23C0C0C0'/%3E%3Crect x='10' y='0' width='4' height='25' fill='%23C0C0C0'/%3E%3Crect x='20' y='0' width='4' height='25' fill='%23C0C0C0'/%3E%3C/g%3E%3C!-- Spoon --%3E%3Cg transform='translate(30, 60)'%3E%3Crect x='10' y='15' width='4' height='45' fill='%23C0C0C0'/%3E%3Cellipse cx='12' cy='10' rx='8' ry='10' fill='%23C0C0C0'/%3E%3C/g%3E%3C!-- Leaves --%3E%3Cpath d='M 160 140 Q 150 130 155 120 Q 160 115 165 120 Q 160 125 160 140 Z' fill='%2327AE60'/%3E%3Cpath d='M 170 145 Q 165 135 172 128 Q 178 125 182 130 Q 178 135 170 145 Z' fill='%2327AE60'/%3E%3C/svg%3E"
            alt="Eco-friendly plates"
          />
        </BannerImageWrapper>
      </Banner>
    </BannersContainer>
  );
}

export default PromoBanners;
