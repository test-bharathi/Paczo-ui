import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Cup from "../assets/images/Cup.png";
import ProductService from "../Services/ProductService";
import axios from "axios";
import paczo from "../assets/images/paczo_bg.png";

const HeroSec = styled.section`
  background: #fff;
  position: relative;
  overflow: hidden;
  padding: 44px 0 52px;
  @media (max-width: 768px) {
    padding: 32px 0 40px;
  }
`;
const HPat = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url(${paczo});
`;
const HeroIn = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  position: relative;
  z-index: 1;
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    padding: 0 16px;
  }
`;
const HText = styled.div`
  flex: 1;
  max-width: 500px;
  h1 {
    font-size: 42px;
    font-weight: 900;
    line-height: 1.18;
    color: #1a1a1a;
    margin-bottom: 14px;
    @media (max-width: 1024px) {
      font-size: 34px;
    }
    @media (max-width: 768px) {
      font-size: 28px;
    }
  }
  p {
    font-size: 15px;
    color: #777;
    font-weight: 600;
    margin-bottom: 28px;
  }
`;
const SubBox = styled.div`
  display: flex;
  align-items: center;
  background: white;
  border: 1.5px solid #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  max-width: 400px;
  .pre {
    padding: 0 12px;
    color: #ccc;
    display: flex;
  }
  input {
    flex: 1;
    padding: 12px 4px;
    border: none;
    outline: none;
    font-size: 14px;
    font-family: "Nunito", sans-serif;
    &::placeholder {
      color: #ccc;
    }
  }
  button {
    background: #1a1a1a;
    color: white;
    padding: 12px 20px;
    font-size: 13px;
    font-weight: 800;
    transition: background 0.2s;
    &:hover {
      background: #333;
    }
  }
  @media (max-width: 768px) {
    max-width: 100%;
  }
`;
const HImg = styled.div`
  flex: 1;
  max-width: 420px;
  display: flex;
  justify-content: center;
  img {
    width: 100%;
    filter: drop-shadow(0 16px 40px rgba(0, 0, 0, 0.12));
    border-radius: 16px;
  }
  @media (max-width: 768px) {
    max-width: 260px;
  }
`;

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const HeroBanner = () => {
  const [data, setData] = useState();

  useEffect(() => {
    async function getProduct() {
      try {
        console.log("called");
        await axios
          .get(
            "https://staging-alpha-api.justact.co.in/system-configs?role=agent",
          )
          .then((res) => setData(res.data.systemConfig.arbitratorsInfo));
      } catch (err) {}
    }

    getProduct();
  }, [true]);

  console.log(data, "data");

  return (
    <HeroSec>
      <HPat />
      <HeroIn>
        <HText>
          <h1>Don't miss our daily amazing deals.</h1>
          <p>Save up to 60% off on your first order</p>
          <SubBox>
            <span className="pre">
              <MailIcon />
            </span>
            <input placeholder="Enter your email address" />
            <button>Subscribe</button>
          </SubBox>
        </HText>
        <HImg>
          <img src={Cup} alt="Products" />
        </HImg>
      </HeroIn>
    </HeroSec>
  );
};

export default HeroBanner;
