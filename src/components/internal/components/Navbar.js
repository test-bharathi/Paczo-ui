// import React, { useState } from "react";
// import styled from "styled-components";
// import {
//   AppBar,
//   Toolbar,
//   Badge,
//   IconButton,
//   TextField,
//   Select,
//   MenuItem,
//   Avatar,
// } from "@mui/material";
// import {
//   Favorite,
//   ShoppingCart,
//   Search as SearchIcon,
// } from "@mui/icons-material";
// import { getSectors } from "../../common/mockApi";

// const StyledAppBar = styled(AppBar)`
//   && {
//     background: #ffedc5;
//     box-shadow: none;
//     border-bottom: 1px solid rgba(0, 0, 0, 0.08);
//     padding: 0;
//   }
// `;

// const StyledToolbar = styled(Toolbar)`
//   && {
//     display: flex;
//     justify-content: space-between;
//     padding: 12px 5%;
//     min-height: 80px;

//     @media (max-width: 768px) {
//       flex-direction: column;
//       gap: 16px;
//       padding: 16px 20px;
//     }
//   }
// `;

// const LeftSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 32px;

//   @media (max-width: 768px) {
//     width: 100%;
//     justify-content: space-between;
//   }
// `;

// const Logo = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   cursor: pointer;
// `;

// const LogoIcon = styled.div`
//   width: 40px;
//   height: 40px;
//   background: linear-gradient(135deg, #ffd700 0%, #ffa500 100%);
//   border-radius: 8px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-weight: 700;
//   color: white;
//   font-size: 20px;
// `;

// const LogoText = styled.div`
//   font-size: 24px;
//   font-weight: 700;
//   color: #2c3e50;

//   span {
//     color: #27ae60;
//   }
// `;

// const EcoLabel = styled.div`
//   background: #27ae60;
//   color: white;
//   padding: 4px 12px;
//   border-radius: 20px;
//   font-size: 12px;
//   font-weight: 600;
//   white-space: nowrap;

//   @media (max-width: 480px) {
//     display: none;
//   }
// `;

// const CenterSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 16px;
//   flex: 1;
//   max-width: 600px;

//   @media (max-width: 768px) {
//     width: 100%;
//     max-width: 100%;
//   }
// `;

// const StyledSelect = styled(Select)`
//   && {
//     background: white;
//     border-radius: 8px 0 0 8px;
//     min-width: 150px;
//     height: 48px;

//     .MuiOutlinedInput-notchedOutline {
//       border: none;
//     }

//     @media (max-width: 768px) {
//       min-width: 120px;
//     }

//     @media (max-width: 480px) {
//       display: none;
//     }
//   }
// `;

// const SearchWrapper = styled.div`
//   flex: 1;
//   position: relative;
//   display: flex;
// `;

// const StyledTextField = styled(TextField)`
//   && {
//     flex: 1;
//     background: white;

//     .MuiOutlinedInput-root {
//       border-radius: 0 8px 8px 0;
//       height: 48px;

//       fieldset {
//         border: none;
//       }

//       input {
//         padding: 12px 16px;
//       }
//     }

//     @media (max-width: 480px) {
//       .MuiOutlinedInput-root {
//         border-radius: 8px;
//       }
//     }
//   }
// `;

// const SearchButton = styled(IconButton)`
//   && {
//     background: #ffb524;
//     border-radius: 0 8px 8px 0;
//     width: 48px;
//     height: 48px;
//     margin-left: -48px;
//     z-index: 1;

//     &:hover {
//       background: #ffa500;
//     }

//     svg {
//       color: white;
//     }

//     @media (max-width: 480px) {
//       border-radius: 8px;
//       margin-left: 0;
//       margin-right: -48px;
//     }
//   }
// `;

// const RightSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 24px;

//   @media (max-width: 768px) {
//     width: 100%;
//     justify-content: flex-end;
//   }
// `;

// const IconWrapper = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   cursor: pointer;
//   transition: transform 0.2s;

//   &:hover {
//     transform: translateY(-2px);
//   }

//   @media (max-width: 480px) {
//     span {
//       display: none;
//     }
//   }
// `;

// const IconText = styled.span`
//   font-size: 14px;
//   color: #2c3e50;
//   font-weight: 500;
// `;

// const UserSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   cursor: pointer;
//   padding: 8px 16px;
//   border-radius: 8px;
//   transition: background 0.2s;

//   &:hover {
//     background: rgba(255, 255, 255, 0.5);
//   }

//   @media (max-width: 768px) {
//     padding: 8px;
//   }
// `;

// const UserInfo = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: flex-end;

//   @media (max-width: 480px) {
//     display: none;
//   }
// `;

// const CartPrice = styled.div`
//   font-size: 16px;
//   font-weight: 700;
//   color: #2c3e50;
// `;

// const UserName = styled.div`
//   font-size: 12px;
//   color: #7f8c8d;
// `;

// function Header({ activeSector, onSectorChange, cartCount = 0 }) {
//   const sectors = getSectors();
//   const [searchVal, setSearchVal] = useState("All Categories");

//   const [category, setCategory] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");

//   const handleCategoryChange = (event) => {
//     setCategory(event.target.value);
//   };

//   const handleSearch = () => {
//     console.log("Searching for:", searchQuery, "in category:", category);
//   };

//   return (
//     <StyledAppBar position="sticky">
//       <StyledToolbar>
//         <LeftSection>
//           <Logo onClick={() => console.log("Navigate to home")}>
//             <LogoIcon>🍃</LogoIcon>
//             <LogoText>
//               Pac<span>zo</span>.in
//             </LogoText>
//           </Logo>
//           <EcoLabel>ECO Friendly</EcoLabel>
//         </LeftSection>

//         <CenterSection>
//           <StyledSelect
//             placeholder="Search eco-friendly products..."
//             value={searchVal}
//             onChange={(e) => setSearchVal(e.target.value)}
//             displayEmpty
//           >
//             <MenuItem value="all">All Categories</MenuItem>
//             <MenuItem value="cups">Disposable Cups</MenuItem>
//             <MenuItem value="containers">Container Box</MenuItem>
//             <MenuItem value="papers">Butter Papers</MenuItem>
//             <MenuItem value="plastics">Eco-Friendly Plastics</MenuItem>
//             <MenuItem value="party">Party Packages</MenuItem>
//           </StyledSelect>

//           <SearchWrapper>
//             <StyledTextField
//               placeholder="Search for items..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               onKeyPress={(e) => e.key === "Enter" && handleSearch()}
//             />
//             <SearchButton onClick={handleSearch}>
//               <SearchIcon />
//             </SearchButton>
//           </SearchWrapper>
//         </CenterSection>

//         <RightSection>
//           <IconWrapper onClick={() => console.log("Navigate to wishlist")}>
//             <Badge badgeContent={cartCount} color="error">
//               <Favorite sx={{ color: "#E74C3C" }} />
//             </Badge>
//             <IconText>Wishlist</IconText>
//           </IconWrapper>

//           <IconWrapper onClick={() => console.log("Navigate to cart")}>
//             <Badge badgeContent={cartCount} color="error">
//               <ShoppingCart sx={{ color: "#2C3E50" }} />
//             </Badge>
//             <IconText>My cart</IconText>
//           </IconWrapper>

//           <UserSection onClick={() => console.log("Navigate to account")}>
//             <UserInfo>
//               <CartPrice>$21</CartPrice>
//               <UserName>Tarun Jothish PS</UserName>
//             </UserInfo>
//             <Avatar sx={{ bgcolor: "#FFD700", color: "#2C3E50" }}>T</Avatar>
//           </UserSection>
//         </RightSection>
//       </StyledToolbar>
//     </StyledAppBar>
//   );
// }

// export default Header;

import React, { useState } from "react";
import styled from "styled-components";
import {
  Badge,
  IconButton,
  TextField,
  Select,
  MenuItem,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import {
  Favorite,
  ShoppingCart,
  Search as SearchIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { getSectors } from "../../common/mockApi";
import { COLORS, FONTS } from "../../common/Styles";

const NavBar = styled.header`
  background: #ffedc5;
  border-bottom: 1px solid rgba(121, 73, 0, 0.12);
  padding: 0 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 72px;

  @media (max-width: 900px) {
    height: 64px;
    padding: 0 4%;
  }

  @media (max-width: 600px) {
    height: 60px;
    padding: 0 16px;
    gap: 10px;
  }
`;

/* ── Logo ── */
const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  flex-shrink: 0;
`;

const LogoIcon = styled.div`
  width: 38px;
  height: 38px;
  background: linear-gradient(135deg, #ffd700 0%, #ffa500 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  box-shadow: 0 2px 8px rgba(255, 165, 0, 0.35);

  @media (max-width: 600px) {
    width: 34px;
    height: 34px;
    font-size: 17px;
    border-radius: 8px;
  }
`;

const LogoText = styled.div`
  font-size: 22px;
  font-weight: 800;
  color: #311e01;
  font-family: ${FONTS.primary};
  letter-spacing: -0.5px;

  span {
    color: #27ae60;
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const EcoBadge = styled.div`
  background: #27ae60;
  color: white;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.3px;
  white-space: nowrap;

  @media (max-width: 700px) {
    display: none;
  }
`;

/* ── Search bar ── */
const SearchBar = styled.div`
  flex: 1;
  max-width: 560px;
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  border: 1.5px solid transparent;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
  box-shadow: 0 1px 4px rgba(49, 30, 1, 0.06);

  &:focus-within {
    border-color: ${COLORS.menuHover};
    box-shadow: 0 0 0 3px rgba(121, 73, 0, 0.1);
  }

  @media (max-width: 900px) {
    max-width: 100%;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

const CategorySelect = styled(Select)`
  && {
    font-family: ${FONTS.primary};
    font-size: 12px;
    font-weight: 600;
    color: ${COLORS.text};
    min-width: 130px;
    border-right: 1.5px solid ${COLORS.border};
    border-radius: 0;

    .MuiSelect-select {
      padding: 10px 8px 10px 12px;
    }
    .MuiOutlinedInput-notchedOutline {
      border: none;
    }
    svg {
      color: ${COLORS.menuHover};
    }

    @media (max-width: 860px) {
      display: none;
    }
  }
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  padding: 10px 14px;
  font-size: 13px;
  font-family: ${FONTS.primary};
  background: transparent;
  color: ${COLORS.text};

  &::placeholder {
    color: #aaa;
  }
`;

const SearchBtn = styled.button`
  width: 44px;
  height: 44px;
  background: ${COLORS.menuHover};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  flex-shrink: 0;

  &:hover {
    background: #5c3700;
  }

  svg {
    color: #fff;
    font-size: 19px;
  }
`;

/* ── Right actions ── */
const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

const ActionBtn = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 8px;
  transition: background 0.18s;
  color: ${COLORS.text};

  &:hover {
    background: rgba(121, 73, 0, 0.08);
  }

  span {
    font-size: 10px;
    font-family: ${FONTS.primary};
    font-weight: 600;
    color: ${COLORS.text};
  }

  @media (max-width: 480px) {
    padding: 4px 6px;
    span {
      display: none;
    }
  }
`;

const CartAction = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${COLORS.menuHover};
  color: #fff;
  padding: 7px 14px;
  border-radius: 10px;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.1s;
  min-width: 90px;

  &:hover {
    background: #5c3700;
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.97);
  }

  @media (max-width: 700px) {
    min-width: auto;
    padding: 7px 10px;
  }
`;

const CartInfo = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 700px) {
    display: none;
  }
`;

const CartTotal = styled.span`
  font-size: 14px;
  font-weight: 700;
  font-family: ${FONTS.primary};
  line-height: 1.2;
`;

const CartLabel = styled.span`
  font-size: 10px;
  opacity: 0.8;
  font-family: ${FONTS.primary};
`;

/* ── Mobile search row ── */
const MobileSearchRow = styled.div`
  display: none;

  @media (max-width: 600px) {
    display: flex;
    background: #ffedc5;
    padding: 0 16px 10px;
  }
`;

const MobileSearchBar = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  border: 1.5px solid ${COLORS.border};
  box-shadow: 0 1px 4px rgba(49, 30, 1, 0.06);

  &:focus-within {
    border-color: ${COLORS.menuHover};
  }
`;

const MobileMenuBtn = styled.button`
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  color: ${COLORS.text};
  padding: 4px;
  border-radius: 6px;

  @media (max-width: 600px) {
    display: flex;
    align-items: center;
  }
`;

function Header({ activeSector, onSectorChange, cartCount = 0 }) {
  const [category, setCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSearch = () => {
    console.log("Searching for:", searchQuery, "in:", category);
  };

  const cartTotal = "$21";

  return (
    <>
      <NavBar>
        {/* Left */}
        <Logo>
          <LogoIcon>🍃</LogoIcon>
          <LogoText>
            Pac<span>zo</span>.in
          </LogoText>
          <EcoBadge>ECO Friendly</EcoBadge>
        </Logo>

        {/* Center search (hidden on mobile) */}
        <SearchBar>
          <CategorySelect
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="all">All Categories</MenuItem>
            <MenuItem value="cups">Disposable Cups</MenuItem>
            <MenuItem value="containers">Container Box</MenuItem>
            <MenuItem value="papers">Butter Papers</MenuItem>
            <MenuItem value="plastics">Eco-Friendly Plastics</MenuItem>
            <MenuItem value="party">Party Packages</MenuItem>
          </CategorySelect>

          <SearchInput
            placeholder="Search eco-friendly products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
          <SearchBtn onClick={handleSearch}>
            <SearchIcon />
          </SearchBtn>
        </SearchBar>

        {/* Right */}
        <Actions>
          <ActionBtn onClick={() => console.log("wishlist")}>
            <Badge
              badgeContent={cartCount}
              color="error"
              sx={{
                "& .MuiBadge-badge": { fontSize: 9, minWidth: 16, height: 16 },
              }}
            >
              <Favorite sx={{ color: "#E74C3C", fontSize: 22 }} />
            </Badge>
            <span>Wishlist</span>
          </ActionBtn>

          <CartAction onClick={() => console.log("cart")}>
            <Badge
              badgeContent={cartCount}
              color="error"
              sx={{
                "& .MuiBadge-badge": { fontSize: 9, minWidth: 16, height: 16 },
              }}
            >
              <ShoppingCart sx={{ color: "#fff", fontSize: 22 }} />
            </Badge>
            <CartInfo>
              <CartTotal>{cartTotal}</CartTotal>
              <CartLabel>My Cart</CartLabel>
            </CartInfo>
          </CartAction>

          <Avatar
            onClick={() => console.log("account")}
            sx={{
              bgcolor: "#FFD700",
              color: "#2C3E50",
              width: 36,
              height: 36,
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              border: "2px solid rgba(121,73,0,0.2)",
              ml: 0.5,
            }}
          >
            T
          </Avatar>

          <MobileMenuBtn onClick={() => setDrawerOpen(true)}>
            <MenuIcon sx={{ fontSize: 26 }} />
          </MobileMenuBtn>
        </Actions>
      </NavBar>

      {/* Mobile search row */}
      <MobileSearchRow>
        <MobileSearchBar>
          <SearchInput
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            style={{ padding: "10px 14px" }}
          />
          <SearchBtn onClick={handleSearch} style={{ borderRadius: 0 }}>
            <SearchIcon />
          </SearchBtn>
        </MobileSearchBar>
      </MobileSearchRow>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <div style={{ width: 260, padding: "16px", fontFamily: FONTS.primary }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <span style={{ fontWeight: 700, fontSize: 16, color: COLORS.text }}>
              Menu
            </span>
            <IconButton onClick={() => setDrawerOpen(false)} size="small">
              <CloseIcon />
            </IconButton>
          </div>
          <List disablePadding>
            {[
              "Home",
              "Products",
              "Wishlist",
              "My Cart",
              "My Account",
              "Track Order",
            ].map((item) => (
              <ListItem
                key={item}
                button
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  "&:hover": { background: COLORS.topHeaderBg },
                }}
              >
                <ListItemText
                  primary={item}
                  primaryTypographyProps={{
                    fontFamily: FONTS.primary,
                    fontSize: 14,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                />
              </ListItem>
            ))}
          </List>
        </div>
      </Drawer>
    </>
  );
}

export default Header;
