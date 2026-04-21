import React from "react";
import StarIcon from "@mui/icons-material/Star";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import {
  ProductCard,
  CardImageWrapper,
  CardBody,
  ProductName,
  PriceRow,
  DiscountPrice,
  OriginalPrice,
  DiscountBadge,
  StarsRow,
  AddToCartButton,
} from "../../common/Styles";

const calcDiscount = (orig, disc) => Math.round(((orig - disc) / orig) * 100);

const StarRating = ({ rating = 0 }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<StarIcon key={i} sx={{ fontSize: 13 }} />);
    } else if (i - 0.5 <= rating) {
      stars.push(<StarHalfIcon key={i} sx={{ fontSize: 13 }} />);
    } else {
      stars.push(<StarBorderIcon key={i} sx={{ fontSize: 13 }} />);
    }
  }
  return <>{stars}</>;
};

const ProductCardItem = ({ product, onAddToCart }) => {
  const { name, originalPrice, discountPrice, ratings, image, id } = product;
  const disc = calcDiscount(originalPrice, discountPrice);

  const handleAddToCart = () => onAddToCart && onAddToCart(product);

  return (
    <ProductCard>
      <CardImageWrapper>
        <img
          src={
            image ||
            `https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200`
          }
          alt={name}
          onError={(e) => {
            e.target.src = ``;
          }}
        />
      </CardImageWrapper>
      <CardBody>
        <ProductName title={name}>{name}</ProductName>
        <StarsRow>
          <StarRating rating={ratings} />
          <span style={{ color: "#888", fontSize: 10, marginLeft: 2 }}>
            ({ratings})
          </span>
        </StarsRow>
        <PriceRow>
          <DiscountPrice>₹{discountPrice}</DiscountPrice>
          <OriginalPrice>₹{originalPrice}</OriginalPrice>
          {disc > 0 && <DiscountBadge>{disc}% off</DiscountBadge>}
        </PriceRow>
        <AddToCartButton onClick={handleAddToCart}>
          <AddShoppingCartIcon sx={{ fontSize: 12 }} />
          Add
        </AddToCartButton>
      </CardBody>
    </ProductCard>
  );
};

export default ProductCardItem;
