import React, { useEffect, useState } from "react";
import styled, {
  createGlobalStyle,
  ThemeProvider,
  keyframes,
} from "styled-components";
import Catering from "./assets/images/catering.svg";
import Browse from "./assets/images/shelves.svg";
import chef from "./assets/images/chef.svg";
import Bio from "./assets/images/bio.svg";
import garlands from "./assets/images/garlands.svg";
import Hotel from "./assets/images/hotel.svg";
import pots from "./assets/images/pots.svg";
import restaurant from "./assets/images/restaurant.svg";
// import shelves from "../assets/images/shelves.svg";
import wedding from "./assets/images/wedding.svg";
import Cup from "./assets/images/Cup.png";
import Price from "./assets/images/price.png";
import Refundable from "./assets/images/Refundable.png";
import Delivery from "./assets/images/Delivery.png";
import Paper from "./assets/images/paper.png";
import Birthday from "./assets/images/birthday.png";
import Food from "./assets/images/Food.png";
import butter_paper from "./assets/images/Butter paper.png";
import lightweight_eco from "./assets/images/Lighweight eco.png";
import Paczo from "./assets/images/Paczo.png";
import HeroBanner from "./internal/HeroSection";
import axios from "axios";

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
  </svg>
);
const FavoriteIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM7.3 14H18l2.3-9H5.2L4.3 2H1v2h2l3.6 7.59-1.35 2.45C5.1 14.32 5 14.65 5 15c0 1.1.9 2 2 2h13v-2H7.4c-.1 0-.1-.07-.1-.1v-.13z" />
  </svg>
);
const StarIcon = ({ filled }) => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill={filled ? "#FDD677" : "#ddd"}
  >
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);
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
const ChevDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
  </svg>
);
const AddCartIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zM7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-9.8-3.3l.03-.12.9-1.58H18c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 22.45 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 15.1 5.9 16 7 16h12v-2H7.42c-.1 0-.22-.09-.22-.2z" />
  </svg>
);
const PinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  </svg>
);
const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);
const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z" />
  </svg>
);
const TruckIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-5 9.5a1.5 1.5 0 1 1 3.001-.001A1.5 1.5 0 0 1 15 17.5zm-9 0a1.5 1.5 0 1 1 3.001-.001A1.5 1.5 0 0 1 6 17.5zM17 12l1.96 2.5H17V12z" />
  </svg>
);
const RefundIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8A5.87 5.87 0 0 1 6 12c0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44 1.21.7 2.52.7 3.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z" />
  </svg>
);
const TagIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
  </svg>
);
const FBIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const LIIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zm2-7a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
  </svg>
);
const IGIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const TWIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);
const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
  </svg>
);
const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);

const theme = {
  primary: "#FDD677",
  primaryDark: "#F5A500",
  secondary: "#FFEDC5",
  bgGradient: "linear-gradient(180deg,#EAF4FF 0%,#F4FEFF 62.98%,#FFF6E5 100%)",
  bgLight: "#FFF6E5",
  text: "#1A1A1A",
  muted: "#999",
  sub: "#666",
  white: "#fff",
  dark: "#1A1A1A",
  border: "#E8DCC8",
};

const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{font-family:'Nunito',sans-serif;background:#FFF6E5;color:#1A1A1A;overflow-x:hidden;-webkit-font-smoothing:antialiased}
  img{max-width:100%;display:block}
  a{text-decoration:none;color:inherit}
  button{cursor:pointer;border:none;outline:none;font-family:inherit}
`;

const NAV_CATS = [
  { label: "Browse All", emoji: Browse },
  { label: "Corporate", emoji: chef },
  { label: "Catering", emoji: Catering },
  { label: "Wedding", emoji: wedding },
  { label: "Decor", emoji: garlands },
  { label: "Restaurants", emoji: restaurant },
  { label: "Hotels", emoji: Hotel },
  { label: "Bio", emoji: Bio },
  { label: "Bulk order", emoji: pots },
];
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

const Wrap = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;
const StarRow = ({ rating, reviews }) => (
  <SW>
    {[1, 2, 3, 4, 5].map((i) => (
      <StarIcon key={i} filled={i <= rating} />
    ))}
    <span>({reviews})</span>
  </SW>
);
const SW = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  span {
    font-size: 11px;
    color: #aaa;
    margin-left: 4px;
  }
`;

/* ── NAVBAR ── */
const NavWrap = styled.header`
  background: #fdd677;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
`;
const NavTop = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 24px;
  max-width: 1200px;
  margin: 0 auto;
  @media (max-width: 768px) {
    padding: 10px 16px;
    gap: 10px;
  }
`;
const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: fit-content;
  .icon {
    font-size: 26px;
  }
  .name {
    font-size: 18px;
    font-weight: 900;
    color: #1a1a1a;
    line-height: 1;
  }
  .sub {
    font-size: 10px;
    font-weight: 700;
    color: #888;
    display: block;
  }
`;
const CatSel = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  @media (max-width: 640px) {
    display: none;
  }
`;
const SBar = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.08);
  input {
    flex: 1;
    padding: 9px 14px;
    border: none;
    outline: none;
    font-size: 14px;
    font-family: "Nunito", sans-serif;
    &::placeholder {
      color: #bbb;
    }
  }
  button {
    background: #f5a500;
    color: white;
    padding: 9px 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
    &:hover {
      background: #e8950a;
    }
  }
`;
const NavActs = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  @media (max-width: 480px) {
    gap: 6px;
  }
`;
const IBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  color: #1a1a1a;
  font-size: 13px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 8px;
  transition: background 0.2s;
  &:hover {
    background: rgba(0, 0, 0, 0.06);
  }
  .lbl {
    @media (max-width: 600px) {
      display: none;
    }
  }
`;
const CBtn = styled(IBtn)`
  background: rgba(255, 255, 255, 0.55);
  border: 1px solid rgba(0, 0, 0, 0.08);
  .sub {
    font-size: 11px;
    color: #777;
    display: block;
    @media (max-width: 600px) {
      display: none;
    }
  }
`;
const UserArea = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  @media (max-width: 900px) {
    display: none;
  }
  img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 2px solid white;
    object-fit: cover;
  }
`;
const Ham = styled.button`
  display: none;
  background: transparent;
  color: #1a1a1a;
  padding: 4px;
  @media (max-width: 768px) {
    display: flex;
  }
`;
const CatNav = styled.nav`
  background: #fff6e5;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;
const CatNI = styled.div`
  display: flex;
  gap: 2px;
  padding: 6px 24px;
  max-width: 1200px;
  margin: 0 auto;
  @media (max-width: 768px) {
    padding: 6px 16px;
  }
`;
const CI = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 7px 34px;
  border-radius: 10px;
  background: transparent;
  font-size: 12px;
  font-weight: 700;
  color: #333;
  white-space: nowrap;
  border-bottom: 2px solid ${(p) => (p.$a ? "#F5A500" : "transparent")};
  transition: all 0.2s;
  .em {
    font-size: 22px;
  }
  &:hover {
    background: rgba(255, 255, 255, 0.6);
  }
  @media (max-width: 768px) {
    padding: 5px 10px;
    .em {
      font-size: 18px;
    }
    font-size: 11px;
  }
`;
const Drawer = styled.div`
  display: none;
  @media (max-width: 768px) {
    display: ${(p) => (p.$o ? "block" : "none")};
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 9999;
  }
`;
const DPanel = styled.div`
  background: white;
  width: 275px;
  height: 100%;
  padding: 20px 18px;
  overflow-y: auto;
  .close {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 16px;
  }
  .item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 13px 0;
    border-bottom: 1px solid #f0f0f0;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    .em {
      font-size: 22px;
    }
  }
`;

const Navbar = () => {
  const [active, setActive] = useState("Corporate");
  const [open, setOpen] = useState(false);
  return (
    <NavWrap>
      <NavTop>
        <Ham onClick={() => setOpen(true)}>
          <MenuIcon />
        </Ham>
        <Logo>
          <span className="icon">
            <img src={Paczo} />
          </span>
          <div>
            <div className="name">Paczo.in</div>
            <span className="sub">ECO Friendly</span>
          </div>
        </Logo>
        <CatSel>
          All Categories <ChevDown />
        </CatSel>
        <SBar>
          <input placeholder="Search for items..." />
          <button>
            <SearchIcon />
          </button>
        </SBar>
        <NavActs>
          <IBtn>
            <FavoriteIcon />
            <span className="lbl">Wishlist</span>
          </IBtn>
          <CBtn>
            <CartIcon />
            <div>
              <span className="lbl">My cart</span>
              <span className="sub">$21</span>
            </div>
          </CBtn>
          <UserArea>
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Tarun"
              alt="user"
            />
            Tarun Jothish PS <ChevDown />
          </UserArea>
        </NavActs>
      </NavTop>
      <CatNav>
        <CatNI>
          {NAV_CATS.map((c) => (
            <CI
              key={c.label}
              $a={active === c.label}
              onClick={() => setActive(c.label)}
            >
              <img className="em" src={c.emoji} />
              {c.label}
            </CI>
          ))}
        </CatNI>
      </CatNav>
      <Drawer $o={open} onClick={() => setOpen(false)}>
        <DPanel onClick={(e) => e.stopPropagation()}>
          <div className="close">
            <button onClick={() => setOpen(false)}>
              <CloseIcon />
            </button>
          </div>
          {NAV_CATS.map((c) => (
            <div key={c.label} className="item" onClick={() => setOpen(false)}>
              {/* <span className="em">{c.emoji}</span> */}
              <img className="em" src={c.emoji} />
              {c.label}
            </div>
          ))}
        </DPanel>
      </Drawer>
    </NavWrap>
  );
};

/* ── PRODUCT CARD ── */
const Card = styled.div`
  background: white;
  border-radius: 14px;
  padding: 14px;
  border: 1px solid #f0f0f0;
  cursor: pointer;
  transition: all 0.25s;
  &:hover {
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);
  }
`;
const CImgW = styled.div`
  background: #f8f8f8;
  border-radius: 10px;
  height: 140px;
  overflow: hidden;
  margin-bottom: 12px;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
    ${Card}:hover & {
      transform: scale(1.07);
    }
  }
  @media (max-width: 600px) {
    height: 110px;
  }
`;
const CCat = styled.div`
  font-size: 10px;
  font-weight: 700;
  color: #bbb;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  margin-bottom: 4px;
`;
const CName = styled.div`
  font-size: 13px;
  font-weight: 800;
  color: #1a1a1a;
  line-height: 1.35;
  margin-bottom: 7px;
`;
const CBot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  .prices {
    display: flex;
    align-items: baseline;
    gap: 6px;
  }
  .now {
    font-size: 18px;
    font-weight: 900;
  }
  .was {
    font-size: 12px;
    color: #ccc;
    text-decoration: line-through;
    font-weight: 600;
  }
`;
const ABtn = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  background: #fdd677;
  color: #1a1a1a;
  padding: 8px 13px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 800;
  transition: all 0.2s;
  &:hover {
    background: #f5a500;
    color: white;
    transform: scale(1.04);
  }
`;

const ProductCard = ({ p }) => (
  <Card>
    <CImgW>
      <img src={p.img} alt={p.name} loading="lazy" />
    </CImgW>
    <CCat>{p.cat}</CCat>
    <CName>{p.name}</CName>
    <StarRow rating={p.rating} reviews={p.reviews} />
    <CBot>
      <div className="prices">
        <span className="now">${p.price}</span>
        <span className="was">${p.old}</span>
      </div>
      <ABtn>
        <AddCartIcon /> Add
      </ABtn>
    </CBot>
  </Card>
);

/* ── PRODUCT SECTION ── */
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

const ProductSection = ({ title }) => {
  const [tab, setTab] = useState("All");
  const [data, setData] = useState();

  useEffect(() => {
    async function getProduct() {
      try {
        await axios
          .get(
            "https://staging-alpha-api.justact.co.in/system-configs?role=agent",
          )
          .then((res) => setData(res.data.systemConfig.arbitratorsInfo));
      } catch (err) {}
    }

    getProduct();
  }, []);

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

/* ── PROMO BANNERS ── */
const PromoSec = styled.section`
  background: linear-gradient(180deg, #eaf4ff 0%, #f4feff 62.98%, #fff6e5 100%);
  padding: 4px 0 36px;
`;
const PGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 0 16px;
  }
`;
const PBan = styled.div`
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  min-height: 180px;
  display: flex;
  align-items: center;
  padding: 36px 28px 28px;
  gap: 16px;
  background: ${(p) => (p.$v === "dark" ? "#FDD677" : "#FFEDC5")};
  @media (max-width: 480px) {
    padding: 32px 20px 24px;
    min-height: 150px;
  }
`;
const PTag = styled.div`
  position: absolute;
  top: 14px;
  left: 14px;
  background: ${(p) => (p.$d ? "#1A1A1A" : "#F5A500")};
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 800;
`;
const PText = styled.div`
  flex: 1;
  h3 {
    font-size: 24px;
    font-weight: 900;
    color: #1a1a1a;
    line-height: 1.2;
    margin-bottom: 8px;
    @media (max-width: 480px) {
      font-size: 18px;
    }
  }
  p {
    font-size: 13px;
    color: #666;
    font-weight: 600;
    margin-bottom: 16px;
  }
`;
const PBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 22px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 800;
  background: ${(p) => (p.$d ? "#1A1A1A" : "#F5A500")};
  color: white;
  transition: all 0.2s;
  &:hover {
    opacity: 0.88;
    transform: translateX(4px);
  }
`;
const PImg = styled.div`
  width: 130px;
  flex-shrink: 0;
  img {
    width: 100%;
    border-radius: 12px;
    object-fit: cover;
  }
  @media (max-width: 480px) {
    width: 90px;
  }
`;

const PromoBanners = () => (
  <PromoSec>
    <PGrid>
      <PBan $v="light">
        <PTag>Free delivery</PTag>
        <PText>
          <h3>Free delivery over $50</h3>
          <p>Shop $50 product and get free delivery anywhere.</p>
          <PBtn>Shop Now →</PBtn>
        </PText>
        <PImg>
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=280&h=260&fit=crop"
            alt=""
          />
        </PImg>
      </PBan>
      <PBan $v="dark">
        <PTag $d>60% off</PTag>
        <PText>
          <h3>Eco-Friendly Plates</h3>
          <p>Save up to 60% off on your first order</p>
          <PBtn $d>Order Now →</PBtn>
        </PText>
        <PImg>
          <img
            src="https://images.unsplash.com/photo-1619195076836-3e13afc9a39e?w=280&h=260&fit=crop"
            alt=""
          />
        </PImg>
      </PBan>
    </PGrid>
  </PromoSec>
);

/* ── WHY CUPZO ── */
const WhySec = styled.section`
  background: #fff6e5;
  padding: 48px 0 52px;
`;
const WhyIn = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  @media (max-width: 768px) {
    padding: 0 16px;
  }
  h2 {
    font-size: 30px;
    font-weight: 900;
    margin-bottom: 24px;
    @media (max-width: 768px) {
      font-size: 24px;
    }
  }
`;
const VBox = styled.div`
  border-radius: 16px;
  overflow: hidden;
  background: #111;
  position: relative;
  padding-top: 56.25%;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
  }
`;

const WhyCupzo = () => (
  <WhySec>
    <WhyIn>
      <h2>Why Cupzo ?</h2>
      <VBox>
        <iframe
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="Why Cupzo"
          allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
          allowFullScreen
        />
      </VBox>
    </WhyIn>
  </WhySec>
);

/* ── FEATURE STRIP ── */
const FeatSec = styled.section`
  background: #fff6e5;
  border-top: 1px solid #f0e8d5;
  padding: 32px 0 36px;
`;
const FGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 0 16px;
    gap: 20px;
  }
`;
const FItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  .icon {
    color: #f5a500;
    flex-shrink: 0;
  }
  h4 {
    font-size: 16px;
    font-weight: 800;
    margin-bottom: 4px;
  }
  p {
    font-size: 13px;
    color: #888;
    font-weight: 600;
    line-height: 1.5;
  }
`;

const FeatureStrip = () => (
  <FeatSec>
    <FGrid>
      <FItem>
        <div className="icon">
          <img src={Price} />
        </div>
        <div>
          <h4>Best Prices & Deals</h4>
          <p>Don't miss our daily amazing deals and prices</p>
        </div>
      </FItem>
      <FItem>
        <div className="icon">
          <img src={Refundable} />
        </div>
        <div>
          <h4>Refundable</h4>
          <p>If your items have damage we agree to refund it</p>
        </div>
      </FItem>
      <FItem>
        <div className="icon">
          <img src={Delivery} />
        </div>
        <div>
          <h4>Free delivery</h4>
          <p>Do purchase over $50 and get free delivery anywhere</p>
        </div>
      </FItem>
    </FGrid>
  </FeatSec>
);

/* ── FOOTER ── */
const FootSec = styled.footer`
  background: #fff6e5;
  border-top: 1px solid #e8dcc8;
  padding: 48px 0 0;
`;
const FootG = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 36px;
  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    padding: 0 16px;
    gap: 28px;
  }
`;
const FBrand = styled.div`
  .logo {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 22px;
    .em {
      font-size: 26px;
    }
    .nm {
      font-size: 20px;
      font-weight: 900;
      color: #f5a500;
      line-height: 1;
    }
    .tg {
      font-size: 11px;
      color: #aaa;
      font-weight: 700;
      display: block;
    }
  }
`;
const CI2 = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 13px;
  font-size: 13px;
  color: #666;
  font-weight: 600;
  .ic {
    color: #bbb;
    flex-shrink: 0;
    margin-top: 1px;
  }
  strong {
    color: #1a1a1a;
  }
`;
const FCol = styled.div`
  h4 {
    font-size: 15px;
    font-weight: 900;
    margin-bottom: 18px;
  }
`;
const FL = styled.div`
  font-size: 14px;
  color: #777;
  font-weight: 600;
  margin-bottom: 12px;
  cursor: pointer;
  transition: color 0.2s;
  &:hover {
    color: #f5a500;
  }
`;
const FBot = styled.div`
  max-width: 1200px;
  margin: 36px auto 0;
  padding: 18px 24px;
  border-top: 1px solid #e8dcc8;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    padding: 16px;
  }
  .copy {
    font-size: 13px;
    color: #aaa;
    font-weight: 600;
  }
`;
const PayI = styled.div`
  display: flex;
  gap: 8px;
  .pi {
    background: white;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 4px 10px;
    font-size: 11px;
    font-weight: 900;
    color: #444;
  }
`;
const Socs = styled.div`
  display: flex;
  gap: 10px;
`;
const SB = styled.a`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #fdd677;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1a1a1a;
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    background: #f5a500;
    color: white;
    transform: translateY(-2px);
  }
`;

const Footer = () => (
  <FootSec>
    <FootG>
      <FBrand>
        <div className="logo">
          <span className="em">
            <img src={Paczo} />
          </span>
          <div>
            <div className="nm">Paczo.in</div>
            <span className="tg">ECO Friendly</span>
          </div>
        </div>
        <CI2>
          <span className="ic">
            <PinIcon />
          </span>
          <span>
            <strong>Address:</strong> 1762 School House Road
          </span>
        </CI2>
        <CI2>
          <span className="ic">
            <PhoneIcon />
          </span>
          <span>
            <strong>Call Us:</strong> 1233-777
          </span>
        </CI2>
        <CI2>
          <span className="ic">
            <MailIcon />
          </span>
          <span>
            <strong>Email:</strong> groceyish@contact.com
          </span>
        </CI2>
        <CI2>
          <span className="ic">
            <ClockIcon />
          </span>
          <span>
            <strong>Work hours:</strong> 8:00 – 20:00, Sunday – Thursday
          </span>
        </CI2>
      </FBrand>
      <FCol>
        <h4>Account</h4>
        {["Wishlist", "Cart", "Track Order", "Shipping Details"].map((l) => (
          <FL key={l}>{l}</FL>
        ))}
      </FCol>
      <FCol>
        <h4>Useful links</h4>
        {["About Us", "Contact", "Hot deals", "Promotions", "New products"].map(
          (l) => (
            <FL key={l}>{l}</FL>
          ),
        )}
      </FCol>
      <FCol>
        <h4>Help Center</h4>
        {[
          "Payments",
          "Refund",
          "Checkout",
          "Shipping",
          "Q&A",
          "Privacy Policy",
        ].map((l) => (
          <FL key={l}>{l}</FL>
        ))}
      </FCol>
    </FootG>
    <FBot>
      <span className="copy">© 2026, All rights reserved</span>
      <PayI>
        <div className="pi">VISA</div>
        <div className="pi">MC</div>
        <div className="pi">AMEX</div>
      </PayI>
      <Socs>
        <SB>
          <FBIcon />
        </SB>
        <SB>
          <LIIcon />
        </SB>
        <SB>
          <IGIcon />
        </SB>
        <SB>
          <TWIcon />
        </SB>
      </Socs>
    </FBot>
  </FootSec>
);

/* ── ROOT ── */
export default function PaczoApp() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Navbar />
      <HeroBanner />
      <ProductSection title="Disposable Cups" />
      <ProductSection title="Container Box" />
      <PromoBanners />
      <ProductSection title="Butter Sheets" />
      <ProductSection title="Eco-Friendly Plastic Cups" />
      <WhyCupzo />
      <FeatureStrip />
      <Footer />
    </ThemeProvider>
  );
}

// import React, { useState } from "react";
// import styled, {
//   createGlobalStyle,
//   ThemeProvider,
//   keyframes,
// } from "styled-components";

// const SearchIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
//   </svg>
// );
// const FavoriteIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
//   </svg>
// );
// const CartIcon = () => (
//   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM7.3 14H18l2.3-9H5.2L4.3 2H1v2h2l3.6 7.59-1.35 2.45C5.1 14.32 5 14.65 5 15c0 1.1.9 2 2 2h13v-2H7.4c-.1 0-.1-.07-.1-.1v-.13z" />
//   </svg>
// );
// const StarIcon = ({ filled }) => (
//   <svg
//     width="13"
//     height="13"
//     viewBox="0 0 24 24"
//     fill={filled ? "#FDD677" : "#ddd"}
//   >
//     <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
//   </svg>
// );
// const ChevLeft = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
//   </svg>
// );
// const ChevRight = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
//   </svg>
// );
// const ChevDown = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
//   </svg>
// );
// const AddCartIcon = () => (
//   <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zM7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-9.8-3.3l.03-.12.9-1.58H18c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 22.45 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 15.1 5.9 16 7 16h12v-2H7.42c-.1 0-.22-.09-.22-.2z" />
//   </svg>
// );
// const PinIcon = () => (
//   <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
//   </svg>
// );
// const PhoneIcon = () => (
//   <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
//   </svg>
// );
// const MailIcon = () => (
//   <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
//   </svg>
// );
// const ClockIcon = () => (
//   <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z" />
//   </svg>
// );
// const TruckIcon = () => (
//   <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-5 9.5a1.5 1.5 0 1 1 3.001-.001A1.5 1.5 0 0 1 15 17.5zm-9 0a1.5 1.5 0 1 1 3.001-.001A1.5 1.5 0 0 1 6 17.5zM17 12l1.96 2.5H17V12z" />
//   </svg>
// );
// const RefundIcon = () => (
//   <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8A5.87 5.87 0 0 1 6 12c0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44 1.21.7 2.52.7 3.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z" />
//   </svg>
// );
// const TagIcon = () => (
//   <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
//   </svg>
// );
// const FBIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
//   </svg>
// );
// const LIIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zm2-7a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
//   </svg>
// );
// const IGIcon = () => (
//   <svg
//     width="16"
//     height="16"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//   >
//     <rect x="2" y="2" width="20" height="20" rx="5" />
//     <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//     <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
//   </svg>
// );
// const TWIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
//   </svg>
// );
// const MenuIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
//   </svg>
// );
// const CloseIcon = () => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
//   </svg>
// );

// const theme = {
//   primary: "#FDD677",
//   primaryDark: "#F5A500",
//   secondary: "#FFEDC5",
//   bgGradient: "linear-gradient(180deg,#EAF4FF 0%,#F4FEFF 62.98%,#FFF6E5 100%)",
//   bgLight: "#FFF6E5",
//   text: "#1A1A1A",
//   muted: "#999",
//   sub: "#666",
//   white: "#fff",
//   dark: "#1A1A1A",
//   border: "#E8DCC8",
// };

// const GlobalStyle = createGlobalStyle`
//   @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
//   *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
//   html{scroll-behavior:smooth}
//   body{font-family:'Nunito',sans-serif;background:#FFF6E5;color:#1A1A1A;overflow-x:hidden;-webkit-font-smoothing:antialiased}
//   img{max-width:100%;display:block}
//   a{text-decoration:none;color:inherit}
//   button{cursor:pointer;border:none;outline:none;font-family:inherit}
// `;

// const NAV_CATS = [
//   { label: "Browse All", emoji: "🏪" },
//   { label: "Corporate", emoji: "👔" },
//   { label: "Catering", emoji: "🍽️" },
//   { label: "Wedding", emoji: "💒" },
//   { label: "Decor", emoji: "🎉" },
//   { label: "Restaurants", emoji: "🍴" },
//   { label: "Hotels", emoji: "🏨" },
//   { label: "Bio", emoji: "🌿" },
//   { label: "Bulk order", emoji: "📦" },
// ];
// const FILTER_TABS = [
//   "All",
//   "Paper cups",
//   "White disposable cups",
//   "Premium thick paper cups",
//   "Eco-friendly paper cups",
//   "Matte finish paper cups",
//   "Polka dot cups",
// ];
// const PRODUCTS = [
//   {
//     id: 1,
//     cat: "Disposable Cups",
//     name: "Recyclable kraft paper cups",
//     price: 2,
//     old: 3.99,
//     rating: 4,
//     reviews: 4,
//     img: "https://images.unsplash.com/photo-1572666341285-c8cb9790ca50?w=300&h=300&fit=crop",
//   },
//   {
//     id: 2,
//     cat: "Party Package",
//     name: "Birthday caps (baby theme)",
//     price: 2,
//     old: 3.99,
//     rating: 4,
//     reviews: 4,
//     img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300&h=300&fit=crop",
//   },
//   {
//     id: 3,
//     cat: "Container Box",
//     name: "Plastic transparent food box",
//     price: 2,
//     old: 3.99,
//     rating: 4,
//     reviews: 4,
//     img: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=300&fit=crop",
//   },
//   {
//     id: 4,
//     cat: "Butter Papers",
//     name: "Brown butter paper sheets",
//     price: 2,
//     old: 3.99,
//     rating: 4,
//     reviews: 4,
//     img: "https://images.unsplash.com/photo-1586788224331-947f68671cf1?w=300&h=300&fit=crop",
//   },
//   {
//     id: 5,
//     cat: "Eco-Friendly",
//     name: "Lightweight eco plastic cup",
//     price: 2,
//     old: 3.99,
//     rating: 4,
//     reviews: 4,
//     img: "https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=300&h=300&fit=crop",
//   },
// ];

// const Wrap = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 24px;
//   @media (max-width: 768px) {
//     padding: 0 16px;
//   }
// `;
// const StarRow = ({ rating, reviews }) => (
//   <SW>
//     {[1, 2, 3, 4, 5].map((i) => (
//       <StarIcon key={i} filled={i <= rating} />
//     ))}
//     <span>({reviews})</span>
//   </SW>
// );
// const SW = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 2px;
//   span {
//     font-size: 11px;
//     color: #aaa;
//     margin-left: 4px;
//   }
// `;

// /* ── NAVBAR ── */
// const NavWrap = styled.header`
//   background: #fdd677;
//   position: sticky;
//   top: 0;
//   z-index: 1000;
//   box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
// `;
// const NavTop = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 14px;
//   padding: 12px 24px;
//   max-width: 1200px;
//   margin: 0 auto;
//   @media (max-width: 768px) {
//     padding: 10px 16px;
//     gap: 10px;
//   }
// `;
// const Logo = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   min-width: fit-content;
//   .icon {
//     font-size: 26px;
//   }
//   .name {
//     font-size: 18px;
//     font-weight: 900;
//     color: #1a1a1a;
//     line-height: 1;
//   }
//   .sub {
//     font-size: 10px;
//     font-weight: 700;
//     color: #888;
//     display: block;
//   }
// `;
// const CatSel = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 5px;
//   background: rgba(255, 255, 255, 0.5);
//   border: 1px solid rgba(0, 0, 0, 0.1);
//   border-radius: 8px;
//   padding: 8px 12px;
//   font-size: 13px;
//   font-weight: 700;
//   cursor: pointer;
//   white-space: nowrap;
//   @media (max-width: 640px) {
//     display: none;
//   }
// `;
// const SBar = styled.div`
//   flex: 1;
//   display: flex;
//   align-items: center;
//   background: white;
//   border-radius: 10px;
//   overflow: hidden;
//   border: 1px solid rgba(0, 0, 0, 0.08);
//   input {
//     flex: 1;
//     padding: 9px 14px;
//     border: none;
//     outline: none;
//     font-size: 14px;
//     font-family: "Nunito", sans-serif;
//     &::placeholder {
//       color: #bbb;
//     }
//   }
//   button {
//     background: #f5a500;
//     color: white;
//     padding: 9px 14px;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     transition: background 0.2s;
//     &:hover {
//       background: #e8950a;
//     }
//   }
// `;
// const NavActs = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   @media (max-width: 480px) {
//     gap: 6px;
//   }
// `;
// const IBtn = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   background: transparent;
//   color: #1a1a1a;
//   font-size: 13px;
//   font-weight: 700;
//   padding: 6px 10px;
//   border-radius: 8px;
//   transition: background 0.2s;
//   &:hover {
//     background: rgba(0, 0, 0, 0.06);
//   }
//   .lbl {
//     @media (max-width: 600px) {
//       display: none;
//     }
//   }
// `;
// const CBtn = styled(IBtn)`
//   background: rgba(255, 255, 255, 0.55);
//   border: 1px solid rgba(0, 0, 0, 0.08);
//   .sub {
//     font-size: 11px;
//     color: #777;
//     display: block;
//     @media (max-width: 600px) {
//       display: none;
//     }
//   }
// `;
// const UserArea = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   font-size: 13px;
//   font-weight: 700;
//   cursor: pointer;
//   @media (max-width: 900px) {
//     display: none;
//   }
//   img {
//     width: 32px;
//     height: 32px;
//     border-radius: 50%;
//     border: 2px solid white;
//     object-fit: cover;
//   }
// `;
// const Ham = styled.button`
//   display: none;
//   background: transparent;
//   color: #1a1a1a;
//   padding: 4px;
//   @media (max-width: 768px) {
//     display: flex;
//   }
// `;
// const CatNav = styled.nav`
//   background: #ffedc5;
//   border-top: 1px solid rgba(0, 0, 0, 0.05);
//   overflow-x: auto;
//   scrollbar-width: none;
//   &::-webkit-scrollbar {
//     display: none;
//   }
// `;
// const CatNI = styled.div`
//   display: flex;
//   gap: 2px;
//   padding: 6px 24px;
//   max-width: 1200px;
//   margin: 0 auto;
//   @media (max-width: 768px) {
//     padding: 6px 16px;
//   }
// `;
// const CI = styled.button`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 3px;
//   padding: 7px 14px;
//   border-radius: 10px;
//   background: transparent;
//   font-size: 12px;
//   font-weight: 700;
//   color: #333;
//   white-space: nowrap;
//   border-bottom: 2px solid ${(p) => (p.$a ? "#F5A500" : "transparent")};
//   transition: all 0.2s;
//   .em {
//     font-size: 22px;
//   }
//   &:hover {
//     background: rgba(255, 255, 255, 0.6);
//   }
//   @media (max-width: 768px) {
//     padding: 5px 10px;
//     .em {
//       font-size: 18px;
//     }
//     font-size: 11px;
//   }
// `;
// const Drawer = styled.div`
//   display: none;
//   @media (max-width: 768px) {
//     display: ${(p) => (p.$o ? "block" : "none")};
//     position: fixed;
//     inset: 0;
//     background: rgba(0, 0, 0, 0.4);
//     z-index: 9999;
//   }
// `;
// const DPanel = styled.div`
//   background: white;
//   width: 275px;
//   height: 100%;
//   padding: 20px 18px;
//   overflow-y: auto;
//   .close {
//     display: flex;
//     justify-content: flex-end;
//     margin-bottom: 16px;
//   }
//   .item {
//     display: flex;
//     align-items: center;
//     gap: 12px;
//     padding: 13px 0;
//     border-bottom: 1px solid #f0f0f0;
//     font-size: 15px;
//     font-weight: 700;
//     cursor: pointer;
//     .em {
//       font-size: 22px;
//     }
//   }
// `;

// const Navbar = () => {
//   const [active, setActive] = useState("Corporate");
//   const [open, setOpen] = useState(false);
//   return (
//     <NavWrap>
//       <NavTop>
//         <Ham onClick={() => setOpen(true)}>
//           <MenuIcon />
//         </Ham>
//         <Logo>
//           <span className="icon">🪣</span>
//           <div>
//             <div className="name">Paczo.in</div>
//             <span className="sub">ECO Friendly</span>
//           </div>
//         </Logo>
//         <CatSel>
//           All Categories <ChevDown />
//         </CatSel>
//         <SBar>
//           <input placeholder="Search for items..." />
//           <button>
//             <SearchIcon />
//           </button>
//         </SBar>
//         <NavActs>
//           <IBtn>
//             <FavoriteIcon />
//             <span className="lbl">Wishlist</span>
//           </IBtn>
//           <CBtn>
//             <CartIcon />
//             <div>
//               <span className="lbl">My cart</span>
//               <span className="sub">$21</span>
//             </div>
//           </CBtn>
//           <UserArea>
//             <img
//               src="https://api.dicebear.com/7.x/avataaars/svg?seed=Tarun"
//               alt="user"
//             />
//             Tarun Jothish PS <ChevDown />
//           </UserArea>
//         </NavActs>
//       </NavTop>
//       <CatNav>
//         <CatNI>
//           {NAV_CATS.map((c) => (
//             <CI
//               key={c.label}
//               $a={active === c.label}
//               onClick={() => setActive(c.label)}
//             >
//               <span className="em">{c.emoji}</span>
//               {c.label}
//             </CI>
//           ))}
//         </CatNI>
//       </CatNav>
//       <Drawer $o={open} onClick={() => setOpen(false)}>
//         <DPanel onClick={(e) => e.stopPropagation()}>
//           <div className="close">
//             <button onClick={() => setOpen(false)}>
//               <CloseIcon />
//             </button>
//           </div>
//           {NAV_CATS.map((c) => (
//             <div key={c.label} className="item" onClick={() => setOpen(false)}>
//               <span className="em">{c.emoji}</span>
//               {c.label}
//             </div>
//           ))}
//         </DPanel>
//       </Drawer>
//     </NavWrap>
//   );
// };

// /* ── HERO ── */
// const HeroSec = styled.section`
//   background: #fff;
//   position: relative;
//   overflow: hidden;
//   padding: 44px 0 52px;
//   @media (max-width: 768px) {
//     padding: 32px 0 40px;
//   }
// `;
// const HPat = styled.div`
//   position: absolute;
//   inset: 0;
//   pointer-events: none;
//   background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FDD677' fill-opacity='0.18'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E");
// `;
// const HeroIn = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 24px;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 40px;
//   position: relative;
//   z-index: 1;
//   @media (max-width: 768px) {
//     flex-direction: column;
//     text-align: center;
//     padding: 0 16px;
//   }
// `;
// const HText = styled.div`
//   flex: 1;
//   max-width: 500px;
//   h1 {
//     font-size: 42px;
//     font-weight: 900;
//     line-height: 1.18;
//     color: #1a1a1a;
//     margin-bottom: 14px;
//     @media (max-width: 1024px) {
//       font-size: 34px;
//     }
//     @media (max-width: 768px) {
//       font-size: 28px;
//     }
//   }
//   p {
//     font-size: 15px;
//     color: #777;
//     font-weight: 600;
//     margin-bottom: 28px;
//   }
// `;
// const SubBox = styled.div`
//   display: flex;
//   align-items: center;
//   background: white;
//   border: 1.5px solid #e0e0e0;
//   border-radius: 10px;
//   overflow: hidden;
//   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
//   max-width: 400px;
//   .pre {
//     padding: 0 12px;
//     color: #ccc;
//     display: flex;
//   }
//   input {
//     flex: 1;
//     padding: 12px 4px;
//     border: none;
//     outline: none;
//     font-size: 14px;
//     font-family: "Nunito", sans-serif;
//     &::placeholder {
//       color: #ccc;
//     }
//   }
//   button {
//     background: #1a1a1a;
//     color: white;
//     padding: 12px 20px;
//     font-size: 13px;
//     font-weight: 800;
//     transition: background 0.2s;
//     &:hover {
//       background: #333;
//     }
//   }
//   @media (max-width: 768px) {
//     max-width: 100%;
//   }
// `;
// const HImg = styled.div`
//   flex: 1;
//   max-width: 420px;
//   display: flex;
//   justify-content: center;
//   img {
//     width: 100%;
//     filter: drop-shadow(0 16px 40px rgba(0, 0, 0, 0.12));
//     border-radius: 16px;
//   }
//   @media (max-width: 768px) {
//     max-width: 260px;
//   }
// `;

// const HeroBanner = () => (
//   <HeroSec>
//     <HPat />
//     <HeroIn>
//       <HText>
//         <h1>Don't miss our daily amazing deals.</h1>
//         <p>Save up to 60% off on your first order</p>
//         <SubBox>
//           <span className="pre">
//             <MailIcon />
//           </span>
//           <input placeholder="Enter your email address" />
//           <button>Subscribe</button>
//         </SubBox>
//       </HText>
//       <HImg>
//         <img
//           src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=480&fit=crop"
//           alt="Products"
//         />
//       </HImg>
//     </HeroIn>
//   </HeroSec>
// );

// /* ── PRODUCT CARD ── */
// const Card = styled.div`
//   background: white;
//   border-radius: 14px;
//   padding: 14px;
//   border: 1px solid #f0f0f0;
//   cursor: pointer;
//   transition: all 0.25s;
//   &:hover {
//     box-shadow: 0 10px 28px rgba(0, 0, 0, 0.1);
//     transform: translateY(-4px);
//   }
// `;
// const CImgW = styled.div`
//   background: #f8f8f8;
//   border-radius: 10px;
//   height: 140px;
//   overflow: hidden;
//   margin-bottom: 12px;
//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//     transition: transform 0.3s;
//     ${Card}:hover & {
//       transform: scale(1.07);
//     }
//   }
//   @media (max-width: 600px) {
//     height: 110px;
//   }
// `;
// const CCat = styled.div`
//   font-size: 10px;
//   font-weight: 700;
//   color: #bbb;
//   text-transform: uppercase;
//   letter-spacing: 0.4px;
//   margin-bottom: 4px;
// `;
// const CName = styled.div`
//   font-size: 13px;
//   font-weight: 800;
//   color: #1a1a1a;
//   line-height: 1.35;
//   margin-bottom: 7px;
// `;
// const CBot = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-top: 10px;
//   .prices {
//     display: flex;
//     align-items: baseline;
//     gap: 6px;
//   }
//   .now {
//     font-size: 18px;
//     font-weight: 900;
//   }
//   .was {
//     font-size: 12px;
//     color: #ccc;
//     text-decoration: line-through;
//     font-weight: 600;
//   }
// `;
// const ABtn = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 5px;
//   background: #fdd677;
//   color: #1a1a1a;
//   padding: 8px 13px;
//   border-radius: 8px;
//   font-size: 13px;
//   font-weight: 800;
//   transition: all 0.2s;
//   &:hover {
//     background: #f5a500;
//     color: white;
//     transform: scale(1.04);
//   }
// `;

// const ProductCard = ({ p }) => (
//   <Card>
//     <CImgW>
//       <img src={p.img} alt={p.name} loading="lazy" />
//     </CImgW>
//     <CCat>{p.cat}</CCat>
//     <CName>{p.name}</CName>
//     <StarRow rating={p.rating} reviews={p.reviews} />
//     <CBot>
//       <div className="prices">
//         <span className="now">${p.price}</span>
//         <span className="was">${p.old}</span>
//       </div>
//       <ABtn>
//         <AddCartIcon /> Add
//       </ABtn>
//     </CBot>
//   </Card>
// );

// /* ── PRODUCT SECTION ── */
// const SecW = styled.section`
//   background: linear-gradient(180deg, #eaf4ff 0%, #f4feff 62.98%, #fff6e5 100%);
//   padding: 36px 0 12px;
// `;
// const SHead = styled.div`
//   display: flex;
//   align-items: flex-start;
//   justify-content: space-between;
//   margin-bottom: 14px;
//   h2 {
//     font-size: 24px;
//     font-weight: 900;
//     @media (max-width: 768px) {
//       font-size: 20px;
//     }
//   }
// `;
// const Arrows = styled.div`
//   display: flex;
//   gap: 8px;
// `;
// const Arr = styled.button`
//   width: 34px;
//   height: 34px;
//   border-radius: 50%;
//   background: white;
//   border: 1.5px solid #ddd;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #666;
//   transition: all 0.2s;
//   &:hover {
//     border-color: #fdd677;
//     background: #fdd677;
//     color: #1a1a1a;
//   }
// `;
// const FRow = styled.div`
//   display: flex;
//   gap: 6px;
//   margin-bottom: 0;
//   overflow-x: auto;
//   scrollbar-width: none;
//   &::-webkit-scrollbar {
//     display: none;
//   }
//   padding-bottom: 2px;
// `;
// const FT = styled.button`
//   padding: 5px 14px;
//   border-radius: 20px;
//   white-space: nowrap;
//   font-size: 12px;
//   font-weight: 700;
//   background: ${(p) => (p.$a ? "#1A1A1A" : "transparent")};
//   color: ${(p) => (p.$a ? "#fff" : "#666")};
//   border: 1.5px solid ${(p) => (p.$a ? "#1A1A1A" : "#ddd")};
//   transition: all 0.2s;
//   &:hover {
//     border-color: #1a1a1a;
//   }
// `;
// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(5, 1fr);
//   gap: 16px;
//   padding: 18px 0 36px;
//   @media (max-width: 1024px) {
//     grid-template-columns: repeat(4, 1fr);
//   }
//   @media (max-width: 768px) {
//     grid-template-columns: repeat(3, 1fr);
//     gap: 12px;
//   }
//   @media (max-width: 560px) {
//     grid-template-columns: repeat(2, 1fr);
//     gap: 10px;
//   }
//   @media (max-width: 360px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const ProductSection = ({ title }) => {
//   const [tab, setTab] = useState("All");
//   return (
//     <SecW>
//       <Wrap>
//         <SHead>
//           <h2>{title}</h2>
//           <Arrows>
//             <Arr>
//               <ChevLeft />
//             </Arr>
//             <Arr>
//               <ChevRight />
//             </Arr>
//           </Arrows>
//         </SHead>
//         <FRow>
//           {FILTER_TABS.map((t) => (
//             <FT key={t} $a={tab === t} onClick={() => setTab(t)}>
//               {t}
//             </FT>
//           ))}
//         </FRow>
//         <Grid>
//           {PRODUCTS.map((p) => (
//             <ProductCard key={p.id} p={p} />
//           ))}
//         </Grid>
//       </Wrap>
//     </SecW>
//   );
// };

// /* ── PROMO BANNERS ── */
// const PromoSec = styled.section`
//   background: linear-gradient(180deg, #eaf4ff 0%, #f4feff 62.98%, #fff6e5 100%);
//   padding: 4px 0 36px;
// `;
// const PGrid = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 24px;
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 20px;
//   @media (max-width: 768px) {
//     grid-template-columns: 1fr;
//     padding: 0 16px;
//   }
// `;
// const PBan = styled.div`
//   border-radius: 16px;
//   overflow: hidden;
//   position: relative;
//   min-height: 180px;
//   display: flex;
//   align-items: center;
//   padding: 36px 28px 28px;
//   gap: 16px;
//   background: ${(p) => (p.$v === "dark" ? "#FDD677" : "#FFEDC5")};
//   @media (max-width: 480px) {
//     padding: 32px 20px 24px;
//     min-height: 150px;
//   }
// `;
// const PTag = styled.div`
//   position: absolute;
//   top: 14px;
//   left: 14px;
//   background: ${(p) => (p.$d ? "#1A1A1A" : "#F5A500")};
//   color: white;
//   padding: 4px 12px;
//   border-radius: 20px;
//   font-size: 11px;
//   font-weight: 800;
// `;
// const PText = styled.div`
//   flex: 1;
//   h3 {
//     font-size: 24px;
//     font-weight: 900;
//     color: #1a1a1a;
//     line-height: 1.2;
//     margin-bottom: 8px;
//     @media (max-width: 480px) {
//       font-size: 18px;
//     }
//   }
//   p {
//     font-size: 13px;
//     color: #666;
//     font-weight: 600;
//     margin-bottom: 16px;
//   }
// `;
// const PBtn = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   padding: 11px 22px;
//   border-radius: 10px;
//   font-size: 14px;
//   font-weight: 800;
//   background: ${(p) => (p.$d ? "#1A1A1A" : "#F5A500")};
//   color: white;
//   transition: all 0.2s;
//   &:hover {
//     opacity: 0.88;
//     transform: translateX(4px);
//   }
// `;
// const PImg = styled.div`
//   width: 130px;
//   flex-shrink: 0;
//   img {
//     width: 100%;
//     border-radius: 12px;
//     object-fit: cover;
//   }
//   @media (max-width: 480px) {
//     width: 90px;
//   }
// `;

// const PromoBanners = () => (
//   <PromoSec>
//     <PGrid>
//       <PBan $v="light">
//         <PTag>Free delivery</PTag>
//         <PText>
//           <h3>Free delivery over $50</h3>
//           <p>Shop $50 product and get free delivery anywhere.</p>
//           <PBtn>Shop Now →</PBtn>
//         </PText>
//         <PImg>
//           <img
//             src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=280&h=260&fit=crop"
//             alt=""
//           />
//         </PImg>
//       </PBan>
//       <PBan $v="dark">
//         <PTag $d>60% off</PTag>
//         <PText>
//           <h3>Eco-Friendly Plates</h3>
//           <p>Save up to 60% off on your first order</p>
//           <PBtn $d>Order Now →</PBtn>
//         </PText>
//         <PImg>
//           <img
//             src="https://images.unsplash.com/photo-1619195076836-3e13afc9a39e?w=280&h=260&fit=crop"
//             alt=""
//           />
//         </PImg>
//       </PBan>
//     </PGrid>
//   </PromoSec>
// );

// /* ── WHY CUPZO ── */
// const WhySec = styled.section`
//   background: #fff6e5;
//   padding: 48px 0 52px;
// `;
// const WhyIn = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 24px;
//   @media (max-width: 768px) {
//     padding: 0 16px;
//   }
//   h2 {
//     font-size: 30px;
//     font-weight: 900;
//     margin-bottom: 24px;
//     @media (max-width: 768px) {
//       font-size: 24px;
//     }
//   }
// `;
// const VBox = styled.div`
//   border-radius: 16px;
//   overflow: hidden;
//   background: #111;
//   position: relative;
//   padding-top: 56.25%;
//   box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
//   iframe {
//     position: absolute;
//     top: 0;
//     left: 0;
//     width: 100%;
//     height: 100%;
//     border: none;
//   }
// `;

// const WhyCupzo = () => (
//   <WhySec>
//     <WhyIn>
//       <h2>Why Cupzo ?</h2>
//       <VBox>
//         <iframe
//           src="https://www.youtube.com/embed/dQw4w9WgXcQ"
//           title="Why Cupzo"
//           allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
//           allowFullScreen
//         />
//       </VBox>
//     </WhyIn>
//   </WhySec>
// );

// /* ── FEATURE STRIP ── */
// const FeatSec = styled.section`
//   background: #fff6e5;
//   border-top: 1px solid #f0e8d5;
//   padding: 32px 0 36px;
// `;
// const FGrid = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 24px;
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 24px;
//   @media (max-width: 768px) {
//     grid-template-columns: 1fr;
//     padding: 0 16px;
//     gap: 20px;
//   }
// `;
// const FItem = styled.div`
//   display: flex;
//   align-items: flex-start;
//   gap: 16px;
//   .icon {
//     color: #f5a500;
//     flex-shrink: 0;
//   }
//   h4 {
//     font-size: 16px;
//     font-weight: 800;
//     margin-bottom: 4px;
//   }
//   p {
//     font-size: 13px;
//     color: #888;
//     font-weight: 600;
//     line-height: 1.5;
//   }
// `;

// const FeatureStrip = () => (
//   <FeatSec>
//     <FGrid>
//       <FItem>
//         <div className="icon">
//           <TagIcon />
//         </div>
//         <div>
//           <h4>Best Prices & Deals</h4>
//           <p>Don't miss our daily amazing deals and prices</p>
//         </div>
//       </FItem>
//       <FItem>
//         <div className="icon">
//           <RefundIcon />
//         </div>
//         <div>
//           <h4>Refundable</h4>
//           <p>If your items have damage we agree to refund it</p>
//         </div>
//       </FItem>
//       <FItem>
//         <div className="icon">
//           <TruckIcon />
//         </div>
//         <div>
//           <h4>Free delivery</h4>
//           <p>Do purchase over $50 and get free delivery anywhere</p>
//         </div>
//       </FItem>
//     </FGrid>
//   </FeatSec>
// );

// /* ── FOOTER ── */
// const FootSec = styled.footer`
//   background: #fff6e5;
//   border-top: 1px solid #e8dcc8;
//   padding: 48px 0 0;
// `;
// const FootG = styled.div`
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 24px;
//   display: grid;
//   grid-template-columns: 1.5fr 1fr 1fr 1fr;
//   gap: 36px;
//   @media (max-width: 1024px) {
//     grid-template-columns: 1fr 1fr;
//   }
//   @media (max-width: 600px) {
//     grid-template-columns: 1fr;
//     padding: 0 16px;
//     gap: 28px;
//   }
// `;
// const FBrand = styled.div`
//   .logo {
//     display: flex;
//     align-items: center;
//     gap: 8px;
//     margin-bottom: 22px;
//     .em {
//       font-size: 26px;
//     }
//     .nm {
//       font-size: 20px;
//       font-weight: 900;
//       color: #f5a500;
//       line-height: 1;
//     }
//     .tg {
//       font-size: 11px;
//       color: #aaa;
//       font-weight: 700;
//       display: block;
//     }
//   }
// `;
// const CI2 = styled.div`
//   display: flex;
//   align-items: flex-start;
//   gap: 10px;
//   margin-bottom: 13px;
//   font-size: 13px;
//   color: #666;
//   font-weight: 600;
//   .ic {
//     color: #bbb;
//     flex-shrink: 0;
//     margin-top: 1px;
//   }
//   strong {
//     color: #1a1a1a;
//   }
// `;
// const FCol = styled.div`
//   h4 {
//     font-size: 15px;
//     font-weight: 900;
//     margin-bottom: 18px;
//   }
// `;
// const FL = styled.div`
//   font-size: 14px;
//   color: #777;
//   font-weight: 600;
//   margin-bottom: 12px;
//   cursor: pointer;
//   transition: color 0.2s;
//   &:hover {
//     color: #f5a500;
//   }
// `;
// const FBot = styled.div`
//   max-width: 1200px;
//   margin: 36px auto 0;
//   padding: 18px 24px;
//   border-top: 1px solid #e8dcc8;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 16px;
//   @media (max-width: 768px) {
//     flex-direction: column;
//     text-align: center;
//     padding: 16px;
//   }
//   .copy {
//     font-size: 13px;
//     color: #aaa;
//     font-weight: 600;
//   }
// `;
// const PayI = styled.div`
//   display: flex;
//   gap: 8px;
//   .pi {
//     background: white;
//     border: 1px solid #ddd;
//     border-radius: 4px;
//     padding: 4px 10px;
//     font-size: 11px;
//     font-weight: 900;
//     color: #444;
//   }
// `;
// const Socs = styled.div`
//   display: flex;
//   gap: 10px;
// `;
// const SB = styled.a`
//   width: 36px;
//   height: 36px;
//   border-radius: 50%;
//   background: #fdd677;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #1a1a1a;
//   cursor: pointer;
//   transition: all 0.2s;
//   &:hover {
//     background: #f5a500;
//     color: white;
//     transform: translateY(-2px);
//   }
// `;

// const Footer = () => (
//   <FootSec>
//     <FootG>
//       <FBrand>
//         <div className="logo">
//           <span className="em">🪣</span>
//           <div>
//             <div className="nm">Paczo.in</div>
//             <span className="tg">ECO Friendly</span>
//           </div>
//         </div>
//         <CI2>
//           <span className="ic">
//             <PinIcon />
//           </span>
//           <span>
//             <strong>Address:</strong> 1762 School House Road
//           </span>
//         </CI2>
//         <CI2>
//           <span className="ic">
//             <PhoneIcon />
//           </span>
//           <span>
//             <strong>Call Us:</strong> 1233-777
//           </span>
//         </CI2>
//         <CI2>
//           <span className="ic">
//             <MailIcon />
//           </span>
//           <span>
//             <strong>Email:</strong> groceyish@contact.com
//           </span>
//         </CI2>
//         <CI2>
//           <span className="ic">
//             <ClockIcon />
//           </span>
//           <span>
//             <strong>Work hours:</strong> 8:00 – 20:00, Sunday – Thursday
//           </span>
//         </CI2>
//       </FBrand>
//       <FCol>
//         <h4>Account</h4>
//         {["Wishlist", "Cart", "Track Order", "Shipping Details"].map((l) => (
//           <FL key={l}>{l}</FL>
//         ))}
//       </FCol>
//       <FCol>
//         <h4>Useful links</h4>
//         {["About Us", "Contact", "Hot deals", "Promotions", "New products"].map(
//           (l) => (
//             <FL key={l}>{l}</FL>
//           ),
//         )}
//       </FCol>
//       <FCol>
//         <h4>Help Center</h4>
//         {[
//           "Payments",
//           "Refund",
//           "Checkout",
//           "Shipping",
//           "Q&A",
//           "Privacy Policy",
//         ].map((l) => (
//           <FL key={l}>{l}</FL>
//         ))}
//       </FCol>
//     </FootG>
//     <FBot>
//       <span className="copy">© 2026, All rights reserved</span>
//       <PayI>
//         <div className="pi">VISA</div>
//         <div className="pi">MC</div>
//         <div className="pi">AMEX</div>
//       </PayI>
//       <Socs>
//         <SB>
//           <FBIcon />
//         </SB>
//         <SB>
//           <LIIcon />
//         </SB>
//         <SB>
//           <IGIcon />
//         </SB>
//         <SB>
//           <TWIcon />
//         </SB>
//       </Socs>
//     </FBot>
//   </FootSec>
// );

// /* ── ROOT ── */
// export default function PaczoApp() {
//   return (
//     <ThemeProvider theme={theme}>
//       <GlobalStyle />
//       <Navbar />
//       <HeroBanner />
//       <ProductSection title="Disposable Cups" />
//       <ProductSection title="Container Box" />
//       <PromoBanners />
//       <ProductSection title="Butter Sheets" />
//       <ProductSection title="Eco-Friendly Plastic Cups" />
//       <WhyCupzo />
//       <FeatureStrip />
//       <Footer />
//     </ThemeProvider>
//   );
// }
