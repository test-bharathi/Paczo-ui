import React, { useState } from "react";
import styled from "styled-components";
import {
  AppBar,
  Toolbar,
  Badge,
  IconButton,
  TextField,
  Select,
  MenuItem,
  Avatar,
} from "@mui/material";
import {
  Favorite,
  ShoppingCart,
  Search as SearchIcon,
} from "@mui/icons-material";

const StyledAppBar = styled(AppBar)`
  && {
    background: #FFEDC5;
    box-shadow: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
    padding: 0;
  }
`;

const StyledToolbar = styled(Toolbar)`
  && {
    display: flex;
    justify-content: space-between;
    padding: 12px 5%;
    min-height: 80px;

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 16px;
      padding: 16px 20px;
    }
  }
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #ffd700 0%, #ffa500 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: white;
  font-size: 20px;
`;

const LogoText = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #2c3e50;

  span {
    color: #27ae60;
  }
`;

const EcoLabel = styled.div`
  background: #27ae60;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;

  @media (max-width: 480px) {
    display: none;
  }
`;

const CenterSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  max-width: 600px;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 100%;
  }
`;

const StyledSelect = styled(Select)`
  && {
    background: white;
    border-radius: 8px 0 0 8px;
    min-width: 150px;
    height: 48px;

    .MuiOutlinedInput-notchedOutline {
      border: none;
    }

    @media (max-width: 768px) {
      min-width: 120px;
    }

    @media (max-width: 480px) {
      display: none;
    }
  }
`;

const SearchWrapper = styled.div`
  flex: 1;
  position: relative;
  display: flex;
`;

const StyledTextField = styled(TextField)`
  && {
    flex: 1;
    background: white;

    .MuiOutlinedInput-root {
      border-radius: 0 8px 8px 0;
      height: 48px;

      fieldset {
        border: none;
      }

      input {
        padding: 12px 16px;
      }
    }

    @media (max-width: 480px) {
      .MuiOutlinedInput-root {
        border-radius: 8px;
      }
    }
  }
`;

const SearchButton = styled(IconButton)`
  && {
    background: #ffb524;
    border-radius: 0 8px 8px 0;
    width: 48px;
    height: 48px;
    margin-left: -48px;
    z-index: 1;

    &:hover {
      background: #ffa500;
    }

    svg {
      color: white;
    }

    @media (max-width: 480px) {
      border-radius: 8px;
      margin-left: 0;
      margin-right: -48px;
    }
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: flex-end;
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    span {
      display: none;
    }
  }
`;

const IconText = styled.span`
  font-size: 14px;
  color: #2c3e50;
  font-weight: 500;
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 8px;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.5);
  }

  @media (max-width: 768px) {
    padding: 8px;
  }
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  @media (max-width: 480px) {
    display: none;
  }
`;

const CartPrice = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #2c3e50;
`;

const UserName = styled.div`
  font-size: 12px;
  color: #7f8c8d;
`;

function Header({ cartCount, wishlistCount }) {
  const [category, setCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const handleCategoryChange = (event) => {
    setCategory(event.target.value);
  };

  const handleSearch = () => {
    console.log("Searching for:", searchQuery, "in category:", category);
  };

  return (
    <StyledAppBar position="sticky">
      <StyledToolbar>
        <LeftSection>
          <Logo onClick={() => console.log("Navigate to home")}>
            <LogoIcon>🍃</LogoIcon>
            <LogoText>
              Pac<span>zo</span>.in
            </LogoText>
          </Logo>
          <EcoLabel>ECO Friendly</EcoLabel>
        </LeftSection>

        <CenterSection>
          <StyledSelect
            value={category}
            onChange={handleCategoryChange}
            displayEmpty
          >
            <MenuItem value="all">All Categories</MenuItem>
            <MenuItem value="cups">Disposable Cups</MenuItem>
            <MenuItem value="containers">Container Box</MenuItem>
            <MenuItem value="papers">Butter Papers</MenuItem>
            <MenuItem value="plastics">Eco-Friendly Plastics</MenuItem>
            <MenuItem value="party">Party Packages</MenuItem>
          </StyledSelect>

          <SearchWrapper>
            <StyledTextField
              placeholder="Search for items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            <SearchButton onClick={handleSearch}>
              <SearchIcon />
            </SearchButton>
          </SearchWrapper>
        </CenterSection>

        <RightSection>
          <IconWrapper onClick={() => console.log("Navigate to wishlist")}>
            <Badge badgeContent={wishlistCount} color="error">
              <Favorite sx={{ color: "#E74C3C" }} />
            </Badge>
            <IconText>Wishlist</IconText>
          </IconWrapper>

          <IconWrapper onClick={() => console.log("Navigate to cart")}>
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCart sx={{ color: "#2C3E50" }} />
            </Badge>
            <IconText>My cart</IconText>
          </IconWrapper>

          <UserSection onClick={() => console.log("Navigate to account")}>
            <UserInfo>
              <CartPrice>$21</CartPrice>
              <UserName>Tarun Jothish PS</UserName>
            </UserInfo>
            <Avatar sx={{ bgcolor: "#FFD700", color: "#2C3E50" }}>T</Avatar>
          </UserSection>
        </RightSection>
      </StyledToolbar>
    </StyledAppBar>
  );
}

export default Header;
