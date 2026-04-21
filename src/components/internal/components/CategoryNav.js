// import React from "react";
// import styled from "styled-components";
// import { Button } from "@mui/material";
// import Catering from "../../../assets/images/catering.svg";
// import Browse from "../../../assets/images/shelves.svg";
// import chef from "../../../assets/images/chef.svg";
// import Bio from "../../../assets/images/bio.svg";
// import garlands from "../../../assets/images/garlands.svg";
// import Hotel from "../../../assets/images/hotel.svg";
// import pots from "../../../assets/images/pots.svg";
// import restaurant from "../../../assets/images/restaurant.svg";
// import wedding from "../../../assets/images/wedding.svg";
// import { getSectors } from "../../common/mockApi";

// const NavContainer = styled.nav`
//   background: #fdd677;
//   padding: 4px 5%;
//   display: flex;
//   justify-content: center;
//   gap: 8px;
//   flex-wrap: wrap;
//   border-bottom: 1px solid rgba(0, 0, 0, 0.05);

//   @media (max-width: 768px) {
//     padding: 16px 20px;
//     gap: 6px;
//   }
// `;

// const CategoryButton = styled(Button)`
//   && {
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     gap: 6px;
//     padding: 10px 16px;
//     background: ${(props) =>
//       props.isactive === "true" ? "#fdd677" : "#fdd677"};
//     border-radius: 10px;
//     min-width: 90px;
//     transition: all 0.3s ease;
//     border: 2px solid
//       ${(props) => (props.isactive === "true" ? "#fdd677" : "transparent")};

//     &:hover {
//       border-color: #fdd677;
//       transform: translateY(-2px);
//       box-shadow: 0 4px 8px rgba(255, 181, 36, 0.2);
//       border-bottom: 2px solid #794900;
//       background: ${(props) =>
//         props.isactive === "true" ? "#fdd677" : "#fdd677"};
//     }

//     .MuiButton-startIcon {
//       margin: 0;
//     }

//     @media (max-width: 768px) {
//       min-width: 80px;
//       padding: 10px 12px;
//       gap: 4px;
//     }

//     @media (max-width: 480px) {
//       min-width: 70px;
//       padding: 8px 10px;
//     }
//   }
// `;

// const IconWrapper = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   img {
//     width: 82px;
//     height: 54px;

//     @media (max-width: 768px) {
//       width: 28px;
//       height: 28px;
//     }

//     @media (max-width: 480px) {
//       width: 24px;
//       height: 24px;
//     }
//   }
// `;

// const CategoryLabel = styled.span`
//   font-size: 13px;
//   color: #2c3e50;
//   font-family: openSans-SemiBold, sans-serif;
//   text-transform: capitalize;
//   white-space: nowrap;

//   @media (max-width: 768px) {
//     font-size: 11px;
//   }

//   @media (max-width: 480px) {
//     font-size: 10px;
//   }
// `;

// // "all" maps to Browse-All API; others map to their sector code (see SECTOR_MAP in mockApi.js)
// // const categories = [
// //   { id: "all", label: "Browse All", icon: Browse, sectorCode: null },
// //   { id: "corporate", label: "Corporate", icon: chef, sectorCode: "CORP" },
// //   { id: "catering", label: "Catering", icon: Catering, sectorCode: "CATT" },
// //   { id: "wedding", label: "Wedding", icon: wedding, sectorCode: "WED" },
// //   { id: "decor", label: "Decor", icon: garlands, sectorCode: null },
// //   {
// //     id: "restaurants",
// //     label: "Restaurants",
// //     icon: restaurant,
// //     sectorCode: "REST",
// //   },
// //   { id: "hotels", label: "Hotels", icon: Hotel, sectorCode: "HOTEL" },
// //   { id: "bio", label: "Bio", icon: Bio, sectorCode: "BIO" },
// //   { id: "bulk", label: "Bulk Order", icon: pots, sectorCode: "BLK" },
// // ];

// /**
//  * Props
//  * ─────
//  * activeCategory : string   — currently selected category id
//  * onCategorySelect : fn(categoryId, sectorCode | null) — called on click
//  */
// function CategoryNav({ onSectorChange, activeSector }) {
//   const sectors = getSectors();

//   const SECTORS = [
//     { id: 10, code: "ALL", name: "Browse", icon: Browse },
//     { id: 11, code: "CORP", name: "Corporate", icon: chef },
//     { id: 12, code: "CATT", name: "Cattering", icon: Catering },
//     { id: 13, code: "CLD", name: "Cloud Kitchen", icon: garlands },
//     { id: 14, code: "WED", name: "Wedding", icon: wedding },
//     { id: 15, code: "REST", name: "Restaurants", icon: restaurant },
//     { id: 16, code: "HOTEL", name: "Hotel", icon: Hotel },
//     { id: 17, code: "BIO", name: "Bio", icon: Bio },
//     { id: 18, code: "BLK", name: "Bulk Order", icon: pots },
//   ];

//   return (
//     <NavContainer>
//       {SECTORS.map((category) => (
//         <CategoryButton
//           key={category.id}
//           isactive={
//             activeSector === "ALL"
//               ? "true"
//               : activeSector === category.id
//                 ? "true"
//                 : "false"
//           }
//           onClick={() =>
//             category.code === "ALL"
//               ? onSectorChange("ALL")
//               : onSectorChange(category.code)
//           }
//         >
//           <IconWrapper>
//             <img src={category.icon} alt={category.label} />
//           </IconWrapper>
//           <CategoryLabel>{category.name}</CategoryLabel>
//         </CategoryButton>
//       ))}
//     </NavContainer>
//   );
// }

// export default CategoryNav;

import React, { useRef } from "react";
import styled from "styled-components";
import Catering from "../../../assets/images/catering.svg";
import Browse from "../../../assets/images/shelves.svg";
import chef from "../../../assets/images/chef.svg";
import Bio from "../../../assets/images/bio.svg";
import garlands from "../../../assets/images/garlands.svg";
import Hotel from "../../../assets/images/hotel.svg";
import pots from "../../../assets/images/pots.svg";
import restaurant from "../../../assets/images/restaurant.svg";
import wedding from "../../../assets/images/wedding.svg";
import cloud_kitchen from "../../../assets/images/cloud_kitchen.png";
import { COLORS, FONTS } from "../../common/Styles";

const NavOuter = styled.nav`
  background: #fdd677;
  border-bottom: 2px solid rgba(121, 73, 0, 0.13);
`;

const NavInner = styled.div`
  max-width: 1340px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  padding: 0 5%;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 900px) {
    padding: 0 16px;
    gap: 2px;
  }
`;

const CategoryBtn = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 14px 8px;
  background: transparent;
  border: none;
  cursor: pointer;
  min-width: 126px;
  flex-shrink: 0;
  transition:
    border-color 0.2s,
    background 0.18s;
  border-radius: 0;
  position: relative;

  &:hover {
    border-bottom-color: ${COLORS.menuHover};
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 3px;
    left: 50%;
    transform: translateX(-50%);
    width: ${({ isactive }) => (isactive === "true" ? "60%" : "0")};
    height: 3px;
    background: ${COLORS.menuHover};
    border-radius: 2px 2px 0 0;
    transition: width 0.2s;
  }

  @media (max-width: 768px) {
    min-width: 76px;
    padding: 8px 10px 7px;
  }

  @media (max-width: 480px) {
    min-width: 68px;
    padding: 8px 8px 6px;
  }
`;

const IconWrap = styled.div`
  width: 54px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: ${({ isactive }) =>
    isactive === "true" ? "rgba(121,73,0,0.10)" : "transparent"};
  transition:
    background 0.2s,
    transform 0.2s;

  ${CategoryBtn}:hover & {
    background: rgba(121, 73, 0, 0.08);
    transform: translateY(-2px);
  }

  img {
    width: 46px;
    height: 36px;
    object-fit: contain;

    @media (max-width: 768px) {
      width: 36px;
      height: 28px;
    }

    @media (max-width: 480px) {
      width: 30px;
      height: 24px;
    }
  }
`;

const CategoryLabel = styled.span`
  font-size: 11px;
  font-weight: ${({ isactive }) => (isactive === "true" ? "700" : "600")};
  color: ${({ isactive }) =>
    isactive === "true" ? COLORS.menuHover : COLORS.text};
  font-family: ${FONTS.primary};
  white-space: nowrap;
  transition:
    color 0.2s,
    font-weight 0.1s;

  @media (max-width: 768px) {
    font-size: 10px;
  }

  @media (max-width: 480px) {
    font-size: 9.5px;
  }
`;

const SECTORS = [
  { id: 10, code: "ALL", name: "Browse All", icon: Browse },
  { id: 11, code: "CORP", name: "Corporate", icon: chef },
  { id: 12, code: "CATT", name: "Catering", icon: Catering },
  { id: 13, code: "WED", name: "Wedding", icon: wedding },
  { id: 14, code: "DEC", name: "Decor", icon: garlands },
  { id: 15, code: "REST", name: "Restaurants", icon: restaurant },
  { id: 16, code: "HOTEL", name: "Hotels", icon: Hotel },
  { id: 17, code: "BIO", name: "Bio", icon: Bio },
  { id: 18, code: "CLD", name: "Cloud Kitchen", icon: cloud_kitchen },
  { id: 19, code: "BLK", name: "Bulk Order", icon: pots },
];

function CategoryNav({ onSectorChange, activeSector }) {
  const navRef = useRef(null);

  const handleClick = (code) => {
    onSectorChange(code === "ALL" ? "ALL" : code);
  };

  const isActive = (sector) => {
    if (activeSector === "ALL" && sector.code === "ALL") return "true";
    if (activeSector === sector.code) return "true";
    return "false";
  };

  return (
    <NavOuter>
      <NavInner ref={navRef}>
        {SECTORS.map((sector) => (
          <CategoryBtn
            key={sector.id}
            isactive={isActive(sector)}
            onClick={() => handleClick(sector.code)}
            aria-label={sector.name}
          >
            <IconWrap isactive={isActive(sector)}>
              <img src={sector.icon} alt={sector.name} />
            </IconWrap>
            <CategoryLabel isactive={isActive(sector)}>
              {sector.name}
            </CategoryLabel>
          </CategoryBtn>
        ))}
      </NavInner>
    </NavOuter>
  );
}

export default CategoryNav;
