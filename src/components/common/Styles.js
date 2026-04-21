// import styled, { createGlobalStyle, css } from "styled-components";

// // ─────────────────────────────────────────────
// // Design Tokens
// // ─────────────────────────────────────────────
// export const COLORS = {
//   topHeaderBg: "#FFEDC5",
//   menuBg: "#FDD677",
//   menuHover: "#794900",
//   text: "#311E01",
//   primaryButtonBg: "#FFC163",
//   primaryButtonHover: "#FFC163",
//   primaryButtonText: "#311E01",
//   white: "#FFFFFF",
//   lightGray: "#F5F5F5",
//   border: "#E8E0D0",
//   starGold: "#FFC163",
//   discountBadge: "#E04A00",
//   addToCart: "#FFC163",
// };

// export const FONTS = {
//   primary: "'Poppins', 'Segoe UI', sans-serif",
// };

// // ─────────────────────────────────────────────
// // Global Styles
// // ─────────────────────────────────────────────
// export const GlobalStyle = createGlobalStyle`
//   *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//   body {
//     font-family: ${FONTS.primary};
//     color: ${COLORS.text};
//     background: ${COLORS.white};
//     -webkit-font-smoothing: antialiased;
//   }
//   a { text-decoration: none; color: inherit; }
// `;

// // ─────────────────────────────────────────────
// // Layout
// // ─────────────────────────────────────────────
// export const PageWrapper = styled.div`
//   width: 100%;
//   min-height: 100vh;
// `;

// export const Container = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 16px;
// `;

// // ─────────────────────────────────────────────
// // Buttons
// // ─────────────────────────────────────────────
// const buttonBase = css`
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   gap: 6px;
//   border: none;
//   border-radius: 6px;
//   cursor: pointer;
//   font-family: ${FONTS.primary};
//   font-weight: 600;
//   transition:
//     background 0.2s,
//     transform 0.1s,
//     box-shadow 0.2s;
//   &:active {
//     transform: scale(0.97);
//   }
// `;

// export const PrimaryButton = styled.button`
//   ${buttonBase}
//   background: ${COLORS.primaryButtonBg};
//   color: ${COLORS.primaryButtonText};
//   padding: ${({ size }) => (size === "sm" ? "6px 14px" : "10px 22px")};
//   font-size: ${({ size }) => (size === "sm" ? "12px" : "14px")};
//   &:hover {
//     background: ${COLORS.menuHover};
//     color: ${COLORS.white};
//     box-shadow: 0 4px 12px rgba(121, 73, 0, 0.25);
//   }
// `;

// export const OutlineButton = styled.button`
//   ${buttonBase}
//   background: transparent;
//   color: ${COLORS.menuHover};
//   border: 1.5px solid ${COLORS.menuHover};
//   padding: 6px 14px;
//   font-size: 12px;
//   &:hover {
//     background: ${COLORS.menuHover};
//     color: ${COLORS.white};
//   }
// `;

// export const AddToCartButton = styled.button`
//   ${buttonBase}
//   background: ${COLORS.addToCart};
//   color: ${COLORS.text};
//   padding: 5px 10px;
//   font-size: 11px;
//   font-weight: 700;
//   border-radius: 4px;
//   width: 100%;
//   &:hover {
//     background: ${COLORS.menuHover};
//     color: ${COLORS.white};
//   }
// `;

// // ─────────────────────────────────────────────
// // Arrow Navigation Button
// // ─────────────────────────────────────────────
// export const ArrowBtn = styled.button`
//   width: 30px;
//   height: 30px;
//   min-width: 30px;
//   border-radius: 50%;
//   border: 1.5px solid ${COLORS.border};
//   background: ${COLORS.white};
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   cursor: pointer;
//   transition: all 0.2s;
//   color: ${COLORS.text};
//   &:hover:not(:disabled) {
//     background: ${COLORS.menuHover};
//     color: ${COLORS.white};
//     border-color: ${COLORS.menuHover};
//   }
//   &:disabled {
//     opacity: 0.35;
//     cursor: not-allowed;
//   }
// `;

// // ─────────────────────────────────────────────
// // Section Header row (title + arrows)
// // ─────────────────────────────────────────────
// export const SectionHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 12px;
//   padding: 0 2px;
// `;

// export const SectionTitle = styled.h2`
//   font-size: ${({ sub }) => (sub ? "16px" : "20px")};
//   font-weight: 700;
//   color: ${COLORS.text};
// `;

// export const ArrowGroup = styled.div`
//   display: flex;
//   gap: 6px;
//   align-items: center;
// `;

// // ─────────────────────────────────────────────
// // Product Card
// // ─────────────────────────────────────────────
// export const ProductGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(5, 1fr);
//   gap: 12px;
//   @media (max-width: 1100px) {
//     grid-template-columns: repeat(4, 1fr);
//   }
//   @media (max-width: 860px) {
//     grid-template-columns: repeat(3, 1fr);
//   }
//   @media (max-width: 600px) {
//     grid-template-columns: repeat(2, 1fr);
//   }
// `;

// export const ProductCard = styled.div`
//   background: ${COLORS.white};
//   border: 1px solid ${COLORS.border};
//   border-radius: 10px;
//   overflow: hidden;
//   transition:
//     box-shadow 0.2s,
//     transform 0.2s;
//   &:hover {
//     box-shadow: 0 6px 20px rgba(49, 30, 1, 0.1);
//     transform: translateY(-2px);
//   }
// `;

// export const CardImageWrapper = styled.div`
//   width: 100%;
//   aspect-ratio: 1;
//   overflow: hidden;
//   background: ${COLORS.topHeaderBg};
//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//     transition: transform 0.3s;
//   }
//   ${ProductCard}:hover & img {
//     transform: scale(1.05);
//   }
// `;

// export const CardBody = styled.div`
//   padding: 8px 10px 10px;
// `;

// export const ProductName = styled.p`
//   font-size: 12px;
//   font-weight: 600;
//   color: ${COLORS.text};
//   margin-bottom: 4px;
//   line-height: 1.3;
//   display: -webkit-box;
//   -webkit-line-clamp: 2;
//   -webkit-box-orient: vertical;
//   overflow: hidden;
//   min-height: 30px;
// `;

// export const PriceRow = styled.div`
//   display: flex;
//   align-items: baseline;
//   gap: 5px;
//   margin-bottom: 2px;
//   flex-wrap: wrap;
// `;

// export const DiscountPrice = styled.span`
//   font-size: 13px;
//   font-weight: 700;
//   color: ${COLORS.text};
// `;

// export const OriginalPrice = styled.span`
//   font-size: 11px;
//   color: #888;
//   text-decoration: line-through;
// `;

// export const DiscountBadge = styled.span`
//   font-size: 10px;
//   font-weight: 700;
//   color: ${COLORS.discountBadge};
// `;

// export const StarsRow = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 2px;
//   margin-bottom: 6px;
//   font-size: 11px;
//   color: ${COLORS.starGold};
// `;

// // ─────────────────────────────────────────────
// // Loading / Empty states
// // ─────────────────────────────────────────────
// export const LoadingBox = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   min-height: 120px;
//   color: ${COLORS.menuHover};
//   font-size: 14px;
//   gap: 8px;
// `;

// export const EmptyBox = styled.div`
//   text-align: center;
//   padding: 32px;
//   color: #888;
//   font-size: 14px;
// `;

// // ─────────────────────────────────────────────
// // Section wrapper
// // ─────────────────────────────────────────────
// export const SectionWrapper = styled.section`
//   padding: 20px 0 10px;
//   border-bottom: 1px solid ${COLORS.border};
//   &:last-child {
//     border-bottom: none;
//   }
// `;

// // ─────────────────────────────────────────────
// // Sub-filter tabs (Paper cups | White disposable..)
// // ─────────────────────────────────────────────
// export const FilterTabs = styled.div`
//   display: flex;
//   gap: 8px;
//   flex-wrap: wrap;
//   margin-bottom: 12px;
// `;

// export const FilterTab = styled.button`
//   padding: 3px 10px;
//   border-radius: 12px;
//   border: 1px solid
//     ${({ active }) => (active ? COLORS.menuHover : COLORS.border)};
//   background: ${({ active }) => (active ? COLORS.menuHover : COLORS.white)};
//   color: ${({ active }) => (active ? COLORS.white : COLORS.text)};
//   font-size: 11px;
//   font-family: ${FONTS.primary};
//   cursor: pointer;
//   transition: all 0.2s;
//   white-space: nowrap;
//   &:hover {
//     background: ${COLORS.menuHover};
//     color: ${COLORS.white};
//     border-color: ${COLORS.menuHover};
//   }
// `;

import styled, { createGlobalStyle, css } from "styled-components";

// ─────────────────────────────────────────────
// Design Tokens
// ─────────────────────────────────────────────
export const COLORS = {
  topHeaderBg: "#FFEDC5",
  menuBg: "#FDD677",
  menuHover: "#794900",
  text: "#311E01",
  primaryButtonBg: "#FFC163",
  primaryButtonHover: "#FFC163",
  primaryButtonText: "#311E01",
  white: "#FFFFFF",
  lightGray: "#F5F5F5",
  border: "#E8E0D0",
  starGold: "#FFC163",
  discountBadge: "#E04A00",
  addToCart: "#FFC163",
};

export const FONTS = {
  primary: "'Poppins', 'Segoe UI', sans-serif",
};

// ─────────────────────────────────────────────
// Global Styles
// ─────────────────────────────────────────────
export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: ${FONTS.primary};
    color: ${COLORS.text};
    background: ${COLORS.white};
    -webkit-font-smoothing: antialiased;
  }
  a { text-decoration: none; color: inherit; }

  /* Scrollbar styling */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: ${COLORS.topHeaderBg}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.menuHover}; border-radius: 3px; }
`;

// ─────────────────────────────────────────────
// Layout
// ─────────────────────────────────────────────
export const PageWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
`;

export const StickyHeader = styled.div`
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 12px rgba(49, 30, 1, 0.1);
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`;

// ─────────────────────────────────────────────
// Buttons
// ─────────────────────────────────────────────
const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-family: ${FONTS.primary};
  font-weight: 600;
  transition:
    background 0.2s,
    transform 0.1s,
    box-shadow 0.2s;
  &:active {
    transform: scale(0.97);
  }
`;

export const PrimaryButton = styled.button`
  ${buttonBase}
  background: ${COLORS.primaryButtonBg};
  color: ${COLORS.primaryButtonText};
  padding: ${({ size }) => (size === "sm" ? "6px 14px" : "10px 22px")};
  font-size: ${({ size }) => (size === "sm" ? "12px" : "14px")};
  &:hover {
    background: ${COLORS.menuHover};
    color: ${COLORS.white};
    box-shadow: 0 4px 12px rgba(121, 73, 0, 0.25);
  }
`;

export const OutlineButton = styled.button`
  ${buttonBase}
  background: transparent;
  color: ${COLORS.menuHover};
  border: 1.5px solid ${COLORS.menuHover};
  padding: 6px 14px;
  font-size: 12px;
  &:hover {
    background: ${COLORS.menuHover};
    color: ${COLORS.white};
  }
`;

export const AddToCartButton = styled.button`
  ${buttonBase}
  background: ${COLORS.addToCart};
  color: ${COLORS.text};
  padding: 5px 10px;
  font-size: 11px;
  font-weight: 700;
  border-radius: 4px;
  width: 100%;
  &:hover {
    background: ${COLORS.menuHover};
    color: ${COLORS.white};
  }
`;

// ─────────────────────────────────────────────
// Arrow Navigation Button
// ─────────────────────────────────────────────
export const ArrowBtn = styled.button`
  width: 30px;
  height: 30px;
  min-width: 30px;
  border-radius: 50%;
  border: 1.5px solid ${COLORS.border};
  background: ${COLORS.white};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  color: ${COLORS.text};
  &:hover:not(:disabled) {
    background: ${COLORS.menuHover};
    color: ${COLORS.white};
    border-color: ${COLORS.menuHover};
  }
  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
`;

// ─────────────────────────────────────────────
// Section Header row (title + arrows)
// ─────────────────────────────────────────────
export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding: 0 2px;
`;

export const SectionTitle = styled.h2`
  font-size: ${({ sub }) => (sub ? "16px" : "20px")};
  font-weight: 700;
  color: ${COLORS.text};
`;

export const ArrowGroup = styled.div`
  display: flex;
  gap: 6px;
  align-items: center;
`;

// ─────────────────────────────────────────────
// Product Card
// ─────────────────────────────────────────────
export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  @media (max-width: 1100px) {
    grid-template-columns: repeat(4, 1fr);
  }
  @media (max-width: 860px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const ProductCard = styled.div`
  background: ${COLORS.white};
  border: 1px solid ${COLORS.border};
  border-radius: 10px;
  overflow: hidden;
  transition:
    box-shadow 0.2s,
    transform 0.2s;
  &:hover {
    box-shadow: 0 6px 20px rgba(49, 30, 1, 0.1);
    transform: translateY(-2px);
  }
`;

export const CardImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: ${COLORS.topHeaderBg};
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }
  ${ProductCard}:hover & img {
    transform: scale(1.05);
  }
`;

export const CardBody = styled.div`
  padding: 8px 10px 10px;
`;

export const ProductName = styled.p`
  font-size: 12px;
  font-weight: 600;
  color: ${COLORS.text};
  margin-bottom: 4px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 30px;
`;

export const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-bottom: 2px;
  flex-wrap: wrap;
`;

export const DiscountPrice = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: ${COLORS.text};
`;

export const OriginalPrice = styled.span`
  font-size: 11px;
  color: #888;
  text-decoration: line-through;
`;

export const DiscountBadge = styled.span`
  font-size: 10px;
  font-weight: 700;
  color: ${COLORS.discountBadge};
`;

export const StarsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  margin-bottom: 6px;
  font-size: 11px;
  color: ${COLORS.starGold};
`;

// ─────────────────────────────────────────────
// Loading / Empty states
// ─────────────────────────────────────────────
export const LoadingBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
  color: ${COLORS.menuHover};
  font-size: 14px;
  gap: 8px;
`;

export const EmptyBox = styled.div`
  text-align: center;
  padding: 32px;
  color: #888;
  font-size: 14px;
`;

// ─────────────────────────────────────────────
// Section wrapper
// ─────────────────────────────────────────────
export const SectionWrapper = styled.section`
  padding: 20px 0 10px;
  border-bottom: 1px solid ${COLORS.border};
  &:last-child {
    border-bottom: none;
  }
`;

// ─────────────────────────────────────────────
// Sub-filter tabs (Paper cups | White disposable..)
// ─────────────────────────────────────────────
export const FilterTabs = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
`;

export const FilterTab = styled.button`
  padding: 3px 10px;
  border-radius: 12px;
  border: 1px solid
    ${({ active }) => (active ? COLORS.menuHover : COLORS.border)};
  background: ${({ active }) => (active ? COLORS.menuHover : COLORS.white)};
  color: ${({ active }) => (active ? COLORS.white : COLORS.text)};
  font-size: 11px;
  font-family: ${FONTS.primary};
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  &:hover {
    background: ${COLORS.menuHover};
    color: ${COLORS.white};
    border-color: ${COLORS.menuHover};
  }
`;
