// import React from "react";
// import styled from "styled-components";
// import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
// import CachedIcon from "@mui/icons-material/Cached";
// import PriceCheckIcon from "@mui/icons-material/PriceCheck";
// import { COLORS, FONTS, Container } from "../../common/Styles";

// const FooterWrap = styled.footer`
//   background: ${COLORS.topHeaderBg};
//   margin-top: 40px;
// `;

// const Perks = styled.div`
//   border-bottom: 1px solid ${COLORS.border};
//   padding: 24px 16px;
// `;

// const PerkGrid = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 20px;
//   @media (max-width: 600px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const Perk = styled.div`
//   display: flex;
//   gap: 12px;
//   align-items: flex-start;
// `;

// const PerkIcon = styled.div`
//   color: ${COLORS.menuHover};
//   flex-shrink: 0;
// `;

// const PerkTitle = styled.p`
//   font-size: 13px;
//   font-weight: 700;
//   color: ${COLORS.text};
//   margin-bottom: 4px;
// `;

// const PerkDesc = styled.p`
//   font-size: 11px;
//   color: #666;
//   line-height: 1.5;
// `;

// const FooterBottom = styled.div`
//   padding: 24px 16px;
// `;

// const FooterGrid = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   display: grid;
//   grid-template-columns: 2fr 1fr 1fr 1fr;
//   gap: 32px;
//   @media (max-width: 860px) {
//     grid-template-columns: 1fr 1fr;
//   }
//   @media (max-width: 500px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const FooterCol = styled.div``;

// const FooterLogo = styled.div`
//   font-size: 20px;
//   font-weight: 800;
//   color: ${COLORS.text};
//   font-family: ${FONTS.primary};
//   margin-bottom: 8px;
//   span {
//     color: ${COLORS.menuHover};
//   }
// `;

// const FooterDesc = styled.p`
//   font-size: 12px;
//   color: #666;
//   line-height: 1.6;
//   margin-bottom: 10px;
// `;

// const FooterColTitle = styled.h4`
//   font-size: 13px;
//   font-weight: 700;
//   color: ${COLORS.text};
//   margin-bottom: 10px;
// `;

// const FooterLink = styled.a`
//   display: block;
//   font-size: 12px;
//   color: #555;
//   margin-bottom: 6px;
//   cursor: pointer;
//   &:hover {
//     color: ${COLORS.menuHover};
//   }
// `;

// const Copyright = styled.div`
//   text-align: center;
//   padding: 12px;
//   border-top: 1px solid ${COLORS.border};
//   font-size: 11px;
//   color: #888;
//   font-family: ${FONTS.primary};
// `;

// const Footer = () => (
//   <FooterWrap>
//     <Perks>
//       <PerkGrid>
//         <Perk>
//           <PerkIcon>
//             <PriceCheckIcon sx={{ fontSize: 30 }} />
//           </PerkIcon>
//           <div>
//             <PerkTitle>Best Prices & Deals</PerkTitle>
//             <PerkDesc>
//               Don't miss our great offers on eco-friendly products at unbeatable
//               prices.
//             </PerkDesc>
//           </div>
//         </Perk>
//         <Perk>
//           <PerkIcon>
//             <CachedIcon sx={{ fontSize: 30 }} />
//           </PerkIcon>
//           <div>
//             <PerkTitle>Refundable</PerkTitle>
//             <PerkDesc>
//               If your item seems to be damaged, you can apply for a refund or
//               exchange.
//             </PerkDesc>
//           </div>
//         </Perk>
//         <Perk>
//           <PerkIcon>
//             <LocalShippingOutlinedIcon sx={{ fontSize: 30 }} />
//           </PerkIcon>
//           <div>
//             <PerkTitle>Free Delivery</PerkTitle>
//             <PerkDesc>
//               Orders above ₹950 get free doorstep delivery anywhere in the
//               region.
//             </PerkDesc>
//           </div>
//         </Perk>
//       </PerkGrid>
//     </Perks>

//     <FooterBottom>
//       <FooterGrid>
//         <FooterCol>
//           <FooterLogo>
//             Paczo<span>.</span>in
//           </FooterLogo>
//           <FooterDesc>
//             Eco-friendly packaging solutions for all your needs. Serving
//             corporate, catering, cloud kitchens, weddings, restaurants, hotels
//             and more.
//           </FooterDesc>
//           <FooterDesc>📞 098765 43210</FooterDesc>
//           <FooterDesc>✉ contact@paczo.in</FooterDesc>
//         </FooterCol>
//         <FooterCol>
//           <FooterColTitle>Account</FooterColTitle>
//           {["About Us", "Cart", "Track Order", "Shipping Details"].map((l) => (
//             <FooterLink key={l}>{l}</FooterLink>
//           ))}
//         </FooterCol>
//         <FooterCol>
//           <FooterColTitle>Useful links</FooterColTitle>
//           {["Contact", "FAQs", "Hot deals", "Promotions", "New products"].map(
//             (l) => (
//               <FooterLink key={l}>{l}</FooterLink>
//             ),
//           )}
//         </FooterCol>
//         <FooterCol>
//           <FooterColTitle>Help Center</FooterColTitle>
//           {[
//             "Payments",
//             "Refund",
//             "Checkout",
//             "Shipping",
//             "QSA",
//             "Privacy Policy",
//           ].map((l) => (
//             <FooterLink key={l}>{l}</FooterLink>
//           ))}
//         </FooterCol>
//       </FooterGrid>
//     </FooterBottom>
//     <Copyright>Vrindaa Technology © 2024. All rights reserved.</Copyright>
//   </FooterWrap>
// );

// export default Footer;

import React from "react";
import styled from "styled-components";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import CachedIcon from "@mui/icons-material/Cached";
import PriceCheckIcon from "@mui/icons-material/PriceCheck";
import { COLORS, FONTS, Container } from "../../common/Styles";

const FooterWrap = styled.footer`
  background: ${COLORS.topHeaderBg};
  margin-top: 48px;
`;

/* ── Perks band ── */
const PerksBar = styled.div`
  border-bottom: 1px solid ${COLORS.border};
  padding: 32px 5%;
`;

const PerksGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 18px;
  }
`;

const Perk = styled.div`
  display: flex;
  gap: 14px;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.55);
  border: 1px solid ${COLORS.border};
  border-radius: 14px;
  padding: 18px 20px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 16px rgba(49, 30, 1, 0.08);
  }
`;

const PerkIconWrap = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: ${COLORS.menuHover};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const PerkTitle = styled.p`
  font-size: 13px;
  font-weight: 700;
  color: ${COLORS.text};
  margin-bottom: 4px;
  font-family: ${FONTS.primary};
`;

const PerkDesc = styled.p`
  font-size: 11.5px;
  color: #666;
  line-height: 1.55;
  font-family: ${FONTS.primary};
`;

/* ── Footer columns ── */
const FooterBody = styled.div`
  padding: 40px 5% 32px;
`;

const FooterGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 36px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const FooterCol = styled.div``;

const BrandLogo = styled.div`
  font-size: 22px;
  font-weight: 800;
  color: ${COLORS.text};
  font-family: ${FONTS.primary};
  margin-bottom: 10px;
  letter-spacing: -0.3px;

  span {
    color: ${COLORS.menuHover};
  }
`;

const FooterDesc = styled.p`
  font-size: 12px;
  color: #666;
  line-height: 1.7;
  margin-bottom: 8px;
  font-family: ${FONTS.primary};
`;

const SocialRow = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 14px;
`;

const SocialBtn = styled.a`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(121, 73, 0, 0.1);
  border: 1px solid ${COLORS.border};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.15s;

  &:hover {
    background: ${COLORS.menuHover};
    transform: translateY(-2px);
  }
`;

const ColTitle = styled.h4`
  font-size: 13px;
  font-weight: 700;
  color: ${COLORS.text};
  margin-bottom: 14px;
  font-family: ${FONTS.primary};
  position: relative;
  padding-bottom: 10px;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 28px;
    height: 2px;
    background: ${COLORS.menuHover};
    border-radius: 1px;
  }
`;

const FooterLink = styled.a`
  display: block;
  font-size: 12px;
  color: #555;
  margin-bottom: 8px;
  cursor: pointer;
  font-family: ${FONTS.primary};
  transition:
    color 0.15s,
    padding-left 0.15s;

  &:hover {
    color: ${COLORS.menuHover};
    padding-left: 4px;
  }
`;

const Copyright = styled.div`
  text-align: center;
  padding: 14px 16px;
  border-top: 1px solid ${COLORS.border};
  font-size: 11.5px;
  color: #888;
  font-family: ${FONTS.primary};
`;

const Footer = () => (
  <FooterWrap>
    <PerksBar>
      <PerksGrid>
        <Perk>
          <PerkIconWrap>
            <PriceCheckIcon sx={{ fontSize: 26 }} />
          </PerkIconWrap>
          <div>
            <PerkTitle>Best Prices & Deals</PerkTitle>
            <PerkDesc>
              Don't miss our great offers on eco-friendly products at unbeatable
              prices.
            </PerkDesc>
          </div>
        </Perk>
        <Perk>
          <PerkIconWrap>
            <CachedIcon sx={{ fontSize: 26 }} />
          </PerkIconWrap>
          <div>
            <PerkTitle>Easy Returns</PerkTitle>
            <PerkDesc>
              If your item seems to be damaged, you can apply for a refund or
              exchange.
            </PerkDesc>
          </div>
        </Perk>
        <Perk>
          <PerkIconWrap>
            <LocalShippingOutlinedIcon sx={{ fontSize: 26 }} />
          </PerkIconWrap>
          <div>
            <PerkTitle>Free Delivery</PerkTitle>
            <PerkDesc>
              Orders above ₹950 get free doorstep delivery anywhere in the
              region.
            </PerkDesc>
          </div>
        </Perk>
      </PerksGrid>
    </PerksBar>

    <FooterBody>
      <FooterGrid>
        <FooterCol>
          <BrandLogo>
            Paczo<span>.</span>in
          </BrandLogo>
          <FooterDesc>
            Eco-friendly packaging solutions for all your needs. Serving
            corporate, catering, cloud kitchens, weddings, restaurants, hotels
            and more.
          </FooterDesc>
          <FooterDesc>📞 098765 43210</FooterDesc>
          <FooterDesc>✉ contact@paczo.in</FooterDesc>
          <SocialRow>
            {["📘", "📸", "🐦", "▶️"].map((icon, i) => (
              <SocialBtn key={i}>{icon}</SocialBtn>
            ))}
          </SocialRow>
        </FooterCol>

        <FooterCol>
          <ColTitle>Account</ColTitle>
          {["About Us", "Cart", "Track Order", "Shipping Details"].map((l) => (
            <FooterLink key={l}>{l}</FooterLink>
          ))}
        </FooterCol>

        <FooterCol>
          <ColTitle>Useful Links</ColTitle>
          {["Contact", "FAQs", "Hot Deals", "Promotions", "New Products"].map(
            (l) => (
              <FooterLink key={l}>{l}</FooterLink>
            ),
          )}
        </FooterCol>

        <FooterCol>
          <ColTitle>Help Center</ColTitle>
          {[
            "Payments",
            "Refund",
            "Checkout",
            "Shipping",
            "QSA",
            "Privacy Policy",
          ].map((l) => (
            <FooterLink key={l}>{l}</FooterLink>
          ))}
        </FooterCol>
      </FooterGrid>
    </FooterBody>

    <Copyright>
      Vrindaa Technology © 2024. All rights reserved. &nbsp;·&nbsp; Made with 🌿
      for a greener planet.
    </Copyright>
  </FooterWrap>
);

export default Footer;
