// import React from "react";
// import styled from "styled-components";
// import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
// import { COLORS, FONTS } from "../../common/Styles";

// const Bar = styled.div`
//   background: ${COLORS.topHeaderBg};
//   padding: 6px 16px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
//   font-size: 12px;
//   font-family: ${FONTS.primary};
//   color: ${COLORS.text};
//   font-weight: 500;
// `;

// const TopHeader = () => (
//   <Bar>
//     <LocalShippingOutlinedIcon sx={{ fontSize: 16 }} />
//     Free delivery on orders above ₹950 &nbsp;|&nbsp; Use code{" "}
//     <strong style={{ marginLeft: 4 }}>PACZO10</strong> for 10% off
//   </Bar>
// );

// export default TopHeader;

import React from "react";
import styled, { keyframes } from "styled-components";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { COLORS, FONTS } from "../../common/Styles";

const marquee = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const Bar = styled.div`
  background: ${COLORS.topHeaderBg};
  padding: 7px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12px;
  font-family: ${FONTS.primary};
  color: ${COLORS.text};
  font-weight: 500;
  border-bottom: 1px solid rgba(121, 73, 0, 0.1);
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 6px 0;
    justify-content: flex-start;
  }
`;

const MarqueeTrack = styled.div`
  display: none;
  @media (max-width: 600px) {
    display: flex;
    white-space: nowrap;
    animation: ${marquee} 18s linear infinite;
    gap: 48px;
  }
`;

const MarqueeItem = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
`;

const StaticContent = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 600px) {
    display: none;
  }
`;

const Divider = styled.span`
  opacity: 0.4;
  margin: 0 4px;
`;

const TopHeader = () => (
  <Bar>
    <StaticContent>
      <LocalShippingOutlinedIcon sx={{ fontSize: 15 }} />
      Free delivery on orders above ₹950
      <Divider>|</Divider>
      Use code{" "}
      <strong style={{ marginLeft: 4, color: COLORS.menuHover }}>
        PACZO10
      </strong>{" "}
      for 10% off
      <Divider>|</Divider>
      🌿 100% Eco-Friendly Products
    </StaticContent>

    {/* Mobile marquee */}
    <MarqueeTrack>
      {[0, 1].map((i) => (
        <MarqueeItem key={i}>
          <LocalShippingOutlinedIcon sx={{ fontSize: 13 }} />
          Free delivery above ₹950 &nbsp;·&nbsp; Code <strong>
            PACZO10
          </strong>{" "}
          for 10% off &nbsp;·&nbsp; 🌿 100% Eco-Friendly
        </MarqueeItem>
      ))}
    </MarqueeTrack>
  </Bar>
);

export default TopHeader;
