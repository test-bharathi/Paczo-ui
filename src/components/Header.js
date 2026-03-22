import React from 'react';
import { Box, Container, Typography, TextField, Badge } from '@mui/material';
import { Search, FavoriteBorder, ShoppingCart, Menu } from '@mui/icons-material';
import styled from 'styled-components';

const HeaderWrapper = styled(Box)`
  background-color: #fff;
  border-bottom: 1px solid #e0e0e0;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const TopBar = styled(Box)`
  background-color: #f8f8f8;
  padding: 8px 0;
`;

const MainHeader = styled(Box)`
  padding: 16px 0;
`;

const Logo = styled(Typography)`
  font-size: 28px;
  font-weight: 700;
  color: #2d5016;
  cursor: pointer;
  
  span {
    color: #8bc34a;
  }
`;

const Tagline = styled(Typography)`
  font-size: 12px;
  color: #666;
  margin-left: 8px;
`;

const SearchBar = styled(TextField)`
  flex: 1;
  max-width: 600px;
  
  .MuiOutlinedInput-root {
    border-radius: 8px;
    background-color: #f5f5f5;
    
    fieldset {
      border: none;
    }
    
    &:hover fieldset {
      border: none;
    }
    
    &.Mui-focused fieldset {
      border: 2px solid #8bc34a;
    }
  }
  
  .MuiOutlinedInput-input {
    padding: 12px 16px;
  }
`;

const IconButton = styled(Box)`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: color 0.3s ease;
  
  &:hover {
    color: #8bc34a;
  }
`;

const CartInfo = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

const CartLabel = styled(Typography)`
  font-size: 12px;
  color: #666;
`;

const CartPrice = styled(Typography)`
  font-size: 16px;
  font-weight: 600;
  color: #333;
`;

const NavBar = styled(Box)`
  background-color: #2d5016;
  padding: 12px 0;
`;

const CategoryButton = styled(Box)`
  background-color: #8bc34a;
  color: #fff;
  padding: 10px 20px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #7cb342;
  }
`;

const NavLink = styled(Typography)`
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: color 0.3s ease;
  
  &:hover {
    color: #8bc34a;
  }
`;

const UserInfo = styled(Box)`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled(Box)`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #8bc34a;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 600;
  font-size: 14px;
`;

const UserName = styled(Typography)`
  color: #fff;
  font-size: 14px;
  font-weight: 500;
`;

const Header = () => {
  return (
    <HeaderWrapper>
      <TopBar>
        <Container maxWidth="xl">
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography fontSize="13px" color="#666">
              Save up to 60% off on your first order
            </Typography>
          </Box>
        </Container>
      </TopBar>
      
      <MainHeader>
        <Container maxWidth="xl">
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box display="flex" alignItems="center" gap={1}>
              <Logo>
                Cup<span>zo</span>
              </Logo>
              <Tagline>ECO Friendly</Tagline>
            </Box>
            
            <SearchBar
              placeholder="Search for items..."
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: <Search sx={{ color: '#999', mr: 1 }} />,
              }}
            />
            
            <Box display="flex" alignItems="center" gap={3}>
              <IconButton>
                <Badge badgeContent={4} color="error">
                  <FavoriteBorder />
                </Badge>
                <Typography fontSize="14px">Wishlist</Typography>
              </IconButton>
              
              <IconButton>
                <Badge badgeContent={1} color="error">
                  <ShoppingCart />
                </Badge>
                <CartInfo>
                  <CartLabel>My cart</CartLabel>
                  <CartPrice>$21</CartPrice>
                </CartInfo>
              </IconButton>
              
              <UserInfo>
                <Avatar>TJ</Avatar>
                <UserName>Tarun Jothish PS</UserName>
              </UserInfo>
            </Box>
          </Box>
        </Container>
      </MainHeader>
      
      <NavBar>
        <Container maxWidth="xl">
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box display="flex" alignItems="center" gap={3}>
              <CategoryButton>
                <Menu />
                <Typography fontSize="14px">Brows All Categories</Typography>
              </CategoryButton>
              <NavLink>Disposable Cups</NavLink>
              <NavLink>Party Package</NavLink>
              <NavLink>Container Box</NavLink>
              <NavLink>Butter Sheets</NavLink>
              <NavLink>Eco Friendly Plastic</NavLink>
              <NavLink>Bio / Paper / Plastic</NavLink>
            </Box>
          </Box>
        </Container>
      </NavBar>
    </HeaderWrapper>
  );
};

export default Header;
