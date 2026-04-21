// SubscribeBanner.tsx (Main component)
import React, { useState } from "react";
import styled from "styled-components";
import { TextField, Button, InputAdornment } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import Image from "../../../assets/images/image_one.png";

const BRANDING_GRADIENT =
  "linear-gradient(180deg, #EAF4FF 0%, #F4FEFF 62.98%, #FFF6E5 100%)";

const BannerContainer = styled.div`
  width: 100%;
  background: ${BRANDING_GRADIENT};
  padding: 40px 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 32px 16px;
    flex-direction: column;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 24px;
  }
`;

const TextSection = styled.div`
  flex: 1;
  color: #4a4a4a;

  h1 {
    font-size: 2.5rem;
    font-weight: 700;
    margin: 0 0 8px 0;
    line-height: 1.1;

    @media (max-width: 600px) {
      font-size: 2rem;
      text-align: center;
    }
  }

  p {
    font-size: 1.1rem;
    color: #6b6b6b;
    margin: 0 0 16px 0;

    @media (max-width: 600px) {
      text-align: center;
    }
  }
`;

const SubscribeForm = styled.form`
  display: flex;
  max-width: 500px;
  width: 100%;

  .MuiTextField-root {
    flex: 1;
    background: #fef7e7;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;

    .MuiOutlinedInput-root {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      fieldset {
        border: none;
      }
    }

    input {
      padding: 12px 16px;
    }
  }

  .MuiButton-root {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    background: #4a4a4a;
    color: white;
    padding: 12px 24px;
    text-transform: none;
    font-weight: 600;

    &:hover {
      background: #333;
    }
  }

  @media (max-width: 600px) {
    max-width: 100%;
  }
`;

const ProductImage = styled.div`
  flex: 1;
  max-width: 500px;

  img {
    width: 100%;
    height: auto;
  }

  @media (max-width: 600px) {
    max-width: 100%;
  }
`;

const SubscribeBanner = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    // Replace with actual API call or logic
    console.log("Subscribed with email:", email);
    alert("Subscribed successfully!");
    setEmail("");
  };

  return (
    <BannerContainer>
      <ContentWrapper>
        <TextSection>
          <h1>Don't miss our daily amazing deals.</h1>
          <p>Save up to 60% off on your first order</p>
          <SubscribeForm onSubmit={handleSubscribe}>
            <TextField
              placeholder="Enter your email address"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutlineIcon style={{ color: "#4a4a4a" }} />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              style={{ borderRadius: 10 }}
              type="submit"
              variant="contained"
            >
              Subscribe
            </Button>
          </SubscribeForm>
        </TextSection>
        <ProductImage>
          <img
            src={Image} // Replace with your actual image URL
            alt="Eco-friendly disposable tableware"
          />
        </ProductImage>
      </ContentWrapper>
    </BannerContainer>
  );
};

export default SubscribeBanner;

// import React, { useState } from "react";
// import styled, { keyframes } from "styled-components";
// import { InputAdornment } from "@mui/material";
// import MailOutlineIcon from "@mui/icons-material/MailOutline";
// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import Image from "../../../assets/images/image_one.png";
// import { COLORS, FONTS } from "../../common/Styles";

// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(20px); }
//   to { opacity: 1; transform: translateY(0); }
// `;

// const BannerWrap = styled.section`
//   width: 100%;
//   background: linear-gradient(180deg, #eaf4ff 0%, #f4feff 62.98%, #fff6e5 100%);
//   padding: 56px 5% 48px;
//   display: flex;
//   justify-content: center;

//   @media (max-width: 768px) {
//     padding: 40px 5% 36px;
//   }

//   @media (max-width: 600px) {
//     padding: 32px 16px 28px;
//   }
// `;

// const Inner = styled.div`
//   max-width: 1200px;
//   width: 100%;
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   align-items: center;
//   gap: 48px;

//   @media (max-width: 860px) {
//     grid-template-columns: 1fr;
//     gap: 32px;
//     text-align: center;
//   }
// `;

// const TextCol = styled.div`
//   animation: ${fadeUp} 0.6s ease both;
// `;

// const OfferChip = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 6px;
//   background: rgba(255, 193, 99, 0.28);
//   border: 1px solid rgba(121, 73, 0, 0.15);
//   color: ${COLORS.menuHover};
//   font-size: 12px;
//   font-weight: 700;
//   padding: 5px 14px;
//   border-radius: 20px;
//   margin-bottom: 18px;
//   font-family: ${FONTS.primary};
//   letter-spacing: 0.2px;

//   @media (max-width: 860px) {
//     margin: 0 auto 18px;
//   }
// `;

// const Headline = styled.h1`
//   font-size: clamp(26px, 3.5vw, 46px);
//   font-weight: 800;
//   color: #311e01;
//   line-height: 1.15;
//   margin-bottom: 14px;
//   font-family: ${FONTS.primary};
//   letter-spacing: -0.5px;

//   em {
//     font-style: normal;
//     color: ${COLORS.menuHover};
//   }
// `;

// const Subtext = styled.p`
//   font-size: 15px;
//   color: #666;
//   margin-bottom: 28px;
//   line-height: 1.6;
//   font-family: ${FONTS.primary};
//   max-width: 400px;

//   @media (max-width: 860px) {
//     margin: 0 auto 28px;
//   }
// `;

// const FormRow = styled.div`
//   display: flex;
//   max-width: 420px;
//   border-radius: 12px;
//   overflow: hidden;
//   box-shadow: 0 4px 18px rgba(49, 30, 1, 0.1);
//   border: 1.5px solid rgba(121, 73, 0, 0.13);

//   @media (max-width: 860px) {
//     margin: 0 auto;
//   }

//   @media (max-width: 480px) {
//     flex-direction: column;
//     border-radius: 12px;
//     overflow: visible;
//     box-shadow: none;
//     border: none;
//     gap: 10px;
//   }
// `;

// const EmailInput = styled.input`
//   flex: 1;
//   padding: 13px 16px 13px 14px;
//   border: none;
//   outline: none;
//   font-size: 13px;
//   font-family: ${FONTS.primary};
//   background: #fff;
//   color: ${COLORS.text};

//   &::placeholder {
//     color: #aaa;
//   }

//   @media (max-width: 480px) {
//     border-radius: 10px;
//     border: 1.5px solid ${COLORS.border};
//     padding: 12px 14px;
//   }
// `;

// const SubscribeBtn = styled.button`
//   padding: 13px 22px;
//   background: ${COLORS.menuHover};
//   color: #fff;
//   border: none;
//   cursor: pointer;
//   font-size: 13px;
//   font-weight: 700;
//   font-family: ${FONTS.primary};
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   white-space: nowrap;
//   transition:
//     background 0.2s,
//     transform 0.1s;

//   &:hover {
//     background: #5c3700;
//   }

//   &:active {
//     transform: scale(0.97);
//   }

//   @media (max-width: 480px) {
//     border-radius: 10px;
//     justify-content: center;
//     padding: 12px 20px;
//   }
// `;

// const TrustRow = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 20px;
//   margin-top: 20px;
//   flex-wrap: wrap;

//   @media (max-width: 860px) {
//     justify-content: center;
//   }
// `;

// const TrustItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   font-size: 12px;
//   color: #555;
//   font-family: ${FONTS.primary};
//   font-weight: 500;
// `;

// const ImageCol = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   animation: ${fadeUp} 0.6s 0.15s ease both;

//   img {
//     width: 100%;
//     max-width: 460px;
//     height: auto;
//     object-fit: contain;
//     filter: drop-shadow(0 12px 32px rgba(49, 30, 1, 0.1));
//   }

//   @media (max-width: 860px) {
//     order: -1;

//     img {
//       max-width: 300px;
//     }
//   }

//   @media (max-width: 480px) {
//     img {
//       max-width: 220px;
//     }
//   }
// `;

// const SubscribeBanner = () => {
//   const [email, setEmail] = useState("");

//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     if (!email || !/\S+@\S+\.\S+/.test(email)) {
//       alert("Please enter a valid email address.");
//       return;
//     }
//     console.log("Subscribed with email:", email);
//     alert("Subscribed successfully!");
//     setEmail("");
//   };

//   return (
//     <BannerWrap>
//       <Inner>
//         <TextCol >
//           <Headline>
//             Don't miss our <em>daily</em> amazing deals.
//           </Headline>
//           <Subtext>
//             Save up to 60% off on your first order. Eco-friendly packaging for
//             every occasion.
//           </Subtext>

//           <FormRow as="form" onSubmit={handleSubscribe}>
//             <EmailInput
//               type="email"
//               placeholder="Enter your email address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             <SubscribeBtn type="submit">Subscribe</SubscribeBtn>
//           </FormRow>
//         </TextCol>

//         <ImageCol>
//           <img src={Image} alt="Eco-friendly disposable tableware" />
//         </ImageCol>
//       </Inner>
//     </BannerWrap>
//   );
// };

// export default SubscribeBanner;
