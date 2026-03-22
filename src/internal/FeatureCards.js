import React from "react";
import styled from "styled-components";

const FeaturesContainer = styled.section`
  padding: 60px 5%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  background: #fff6e5;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 40px 5%;
  }
`;

const FeatureCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  display: flex;
  gap: 20px;
  align-items: flex-start;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 768px) {
    padding: 28px 20px;
    gap: 16px;
  }
`;

const IconWrapper = styled.div`
  width: 64px;
  height: 64px;
  background: ${(props) => props.gradient};
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px ${(props) => props.shadow};
  font-size: 32px;

  @media (max-width: 768px) {
    width: 56px;
    height: 56px;
    font-size: 28px;
  }
`;

const FeatureContent = styled.div`
  flex: 1;
`;

const FeatureTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin: 0 0 8px 0;

  @media (max-width: 768px) {
    font-size: 16px;
    margin-bottom: 6px;
  }
`;

const FeatureDescription = styled.p`
  font-size: 13px;
  color: #666;
  margin: 0;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

const features = [
  {
    id: 1,
    icon: "💰",
    title: "Best Prices & Deals",
    description: "Don't miss our daily amazing deals and prices",
    gradient: "linear-gradient(135deg, #FFB524 0%, #FFA500 100%)",
    shadow: "rgba(255, 181, 36, 0.25)",
  },
  {
    id: 2,
    icon: "🔄",
    title: "Refundable",
    description: "If your items have damage we agree to refund it",
    gradient: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
    shadow: "rgba(239, 68, 68, 0.25)",
  },
  {
    id: 3,
    icon: "🚚",
    title: "Free delivery",
    description: "Do purchase over $50 and get free delivery anywhere",
    gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
    shadow: "rgba(16, 185, 129, 0.25)",
  },
];

function FeatureCards() {
  const handleFeatureClick = (featureTitle) => {
    console.log("Feature clicked:", featureTitle);
  };

  return (
    <FeaturesContainer>
      {features.map((feature) => (
        <FeatureCard
          key={feature.id}
          onClick={() => handleFeatureClick(feature.title)}
        >
          <IconWrapper gradient={feature.gradient} shadow={feature.shadow}>
            {feature.icon}
          </IconWrapper>
          <FeatureContent>
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
          </FeatureContent>
        </FeatureCard>
      ))}
    </FeaturesContainer>
  );
}

export default FeatureCards;
