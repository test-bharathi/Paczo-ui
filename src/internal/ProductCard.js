import React, { useState } from "react";
import styled from "styled-components";
import Paper from "../assets/images/paper.png";
import Birthday from "../assets/images/birthday.png";
import Food from "../assets/images/Food.png";
import butter_paper from "../assets/images/Butter paper.png";
import lightweight_eco from "../assets/images/Lighweight eco.png";
import Paczo from "../assets/images/Paczo.png";

const ChevLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
  </svg>
);
const ChevRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
  </svg>
);

const SecW = styled.section`
  background: linear-gradient(180deg, #eaf4ff 0%, #f4feff 62.98%, #fff6e5 100%);
  padding: 36px 0 12px;
`;
const SHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 14px;
  h2 {
    font-size: 24px;
    font-weight: 900;
    @media (max-width: 768px) {
      font-size: 20px;
    }
  }
`;
const Arrows = styled.div`
  display: flex;
  gap: 8px;
`;
const Arr = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: white;
  border: 1.5px solid #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  transition: all 0.2s;
  &:hover {
    border-color: #fdd677;
    background: #fdd677;
    color: #1a1a1a;
  }
`;
const FRow = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 0;
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  padding-bottom: 2px;
`;
const FT = styled.button`
  padding: 5px 14px;
  border-radius: 20px;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 700;
  background: ${(p) => (p.$a ? "#1A1A1A" : "transparent")};
  color: ${(p) => (p.$a ? "#fff" : "#666")};
  border: 1.5px solid ${(p) => (p.$a ? "#1A1A1A" : "#ddd")};
  transition: all 0.2s;
  &:hover {
    border-color: #1a1a1a;
  }
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  padding: 18px 0 36px;
  @media (max-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  @media (max-width: 560px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`;

const Wrap = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const FILTER_TABS = [
  "All",
  "Paper cups",
  "White disposable cups",
  "Premium thick paper cups",
  "Eco-friendly paper cups",
  "Matte finish paper cups",
  "Polka dot cups",
];

const PRODUCTS = [
  {
    id: 1,
    cat: "Disposable Cups",
    name: "Recyclable kraft paper cups",
    price: 2,
    old: 3.99,
    rating: 4,
    reviews: 4,
    img: Paper,
  },
  {
    id: 2,
    cat: "Party Package",
    name: "Birthday caps (baby theme)",
    price: 2,
    old: 3.99,
    rating: 4,
    reviews: 4,
    img: Birthday,
  },
  {
    id: 3,
    cat: "Container Box",
    name: "Plastic transparent food box",
    price: 2,
    old: 3.99,
    rating: 4,
    reviews: 4,
    img: Food,
  },
  {
    id: 4,
    cat: "Butter Papers",
    name: "Brown butter paper sheets",
    price: 2,
    old: 3.99,
    rating: 4,
    reviews: 4,
    img: butter_paper,
  },
  {
    id: 5,
    cat: "Eco-Friendly",
    name: "Lightweight eco plastic cup",
    price: 2,
    old: 3.99,
    rating: 4,
    reviews: 4,
    img: lightweight_eco,
  },
];

const ProductSection = ({ title }) => {
  const [tab, setTab] = useState("All");
  return (
    <SecW>
      <Wrap>
        <SHead>
          <h2>{title}</h2>
          <Arrows>
            <Arr>
              <ChevLeft />
            </Arr>
            <Arr>
              <ChevRight />
            </Arr>
          </Arrows>
        </SHead>
        <FRow>
          {FILTER_TABS.map((t) => (
            <FT key={t} $a={tab === t} onClick={() => setTab(t)}>
              {t}
            </FT>
          ))}
        </FRow>
        <Grid>
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </Grid>
      </Wrap>
    </SecW>
  );
};

export default ProductSection;
