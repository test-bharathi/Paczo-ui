import React from "react";
import styled from "styled-components";
import { Button } from "@mui/material";
import Catering from "../assets/images/catering.svg";
import Browse from "../assets/images/shelves.svg";
import chef from "../assets/images/chef.svg";
import Bio from "../assets/images/bio.svg";
import garlands from "../assets/images/garlands.svg";
import Hotel from "../assets/images/hotel.svg";
import pots from "../assets/images/pots.svg";
import restaurant from "../assets/images/restaurant.svg";
// import shelves from "../assets/images/shelves.svg";
import wedding from "../assets/images/wedding.svg";

const NavContainer = styled.nav`
  background: #fdd677;
  padding: 16px 5%;
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);

  @media (max-width: 768px) {
    padding: 16px 20px;
    gap: 6px;
  }
`;

const CategoryButton = styled(Button)`
  && {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 10px 16px;
    background: white;
    border-radius: 10px;
    min-width: 90px;
    transition: all 0.3s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    border: 2px solid transparent;

    &:hover {
      border-color: #ffb524;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(255, 181, 36, 0.2);
    }

    .MuiButton-startIcon {
      margin: 0;
    }

    @media (max-width: 768px) {
      min-width: 80px;
      padding: 10px 12px;
      gap: 4px;
    }

    @media (max-width: 480px) {
      min-width: 70px;
      padding: 8px 10px;
    }
  }
`;

const IconWrapper = styled.div`
  font-size: 32px;
  color: #3b71ca;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    font-size: 32px;

    @media (max-width: 768px) {
      font-size: 28px;
    }

    @media (max-width: 480px) {
      font-size: 24px;
    }
  }
`;

const CategoryLabel = styled.span`
  font-size: 13px;
  color: #2c3e50;
  font-weight: 500;
  text-transform: capitalize;
  white-space: nowrap;

  @media (max-width: 768px) {
    font-size: 11px;
  }

  @media (max-width: 480px) {
    font-size: 10px;
  }
`;

const categories = [
  { id: "all", label: "Browse All", icon: Browse, active: true },
  { id: "corporate", label: "Corporate", icon: chef },
  { id: "catering", label: "Catering", icon: Catering },
  { id: "wedding", label: "Wedding", icon: wedding },
  { id: "decor", label: "Decor", icon: garlands },
  { id: "restaurants", label: "Restaurants", icon: restaurant },
  { id: "hotels", label: "Hotels", icon: Hotel },
  { id: "bio", label: "Bio", icon: Bio },
  { id: "bulk", label: "Bulk Order", icon: pots },
];

function CategoryNav() {
  const [activeCategory, setActiveCategory] = React.useState("all");

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    console.log("Category selected:", categoryId);
  };

  return (
    <NavContainer>
      {categories.map((category) => (
        <CategoryButton
          key={category.id}
          active={activeCategory === category.id}
          onClick={() => handleCategoryClick(category.id)}
        >
          <IconWrapper>
            {" "}
            <img
              src={category.icon} // Replace with your actual image URL
              alt="Eco-friendly disposable tableware"
            />
          </IconWrapper>
          <CategoryLabel>{category.label}</CategoryLabel>
        </CategoryButton>
      ))}
    </NavContainer>
  );
}

export default CategoryNav;
