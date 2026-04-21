// import React, { useState } from "react";
// import styled from "styled-components";

// const WhyContainer = styled.section`
//   padding: 60px 5%;
//   background: #fff6e5;

//   @media (max-width: 768px) {
//     padding: 40px 5%;
//   }
// `;

// const Title = styled.h2`
//   font-size: 32px;
//   font-weight: 700;
//   color: #333;
//   margin: 0 0 32px 0;
//   text-align: center;

//   @media (max-width: 768px) {
//     font-size: 26px;
//     margin-bottom: 24px;
//   }
// `;

// const VideoContainer = styled.div`
//   max-width: 900px;
//   margin: 0 auto;
//   border-radius: 16px;
//   overflow: hidden;
//   box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
//   position: relative;
//   background: #000;
// `;

// const VideoWrapper = styled.div`
//   position: relative;
//   width: 100%;
//   padding-bottom: 56.25%; /* 16:9 aspect ratio */
//   background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #f59e0b 100%);
//   cursor: pointer;
// `;

// const VideoContent = styled.div`
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background-image:
//     radial-gradient(
//       circle at 20% 30%,
//       rgba(139, 92, 246, 0.3) 0%,
//       transparent 50%
//     ),
//     radial-gradient(
//       circle at 80% 70%,
//       rgba(236, 72, 153, 0.3) 0%,
//       transparent 50%
//     );
// `;

// const PlayButtonContainer = styled.div`
//   position: relative;
//   z-index: 2;
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 12px;
// `;

// const PlayButton = styled.div`
//   width: 80px;
//   height: 80px;
//   background: rgba(255, 255, 255, 0.95);
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);

//   &:hover {
//     transform: scale(1.1);
//     background: white;
//     box-shadow: 0 8px 28px rgba(0, 0, 0, 0.2);
//   }

//   &::after {
//     content: "";
//     width: 0;
//     height: 0;
//     border-style: solid;
//     border-width: 15px 0 15px 26px;
//     border-color: transparent transparent transparent #dc2626;
//     margin-left: 6px;
//   }

//   @media (max-width: 768px) {
//     width: 64px;
//     height: 64px;

//     &::after {
//       border-width: 12px 0 12px 20px;
//     }
//   }
// `;

// const VideoTime = styled.div`
//   color: white;
//   font-size: 16px;
//   font-weight: 500;
//   background: rgba(0, 0, 0, 0.5);
//   padding: 6px 20px;
//   border-radius: 20px;
//   backdrop-filter: blur(8px);

//   @media (max-width: 768px) {
//     font-size: 14px;
//     padding: 5px 16px;
//   }
// `;

// const VideoTitle = styled.div`
//   position: absolute;
//   top: 20px;
//   left: 20px;
//   color: white;
//   font-size: 14px;
//   font-weight: 500;
//   background: rgba(0, 0, 0, 0.4);
//   padding: 6px 16px;
//   border-radius: 16px;
//   backdrop-filter: blur(8px);
//   max-width: 80%;

//   @media (max-width: 768px) {
//     font-size: 12px;
//     padding: 5px 12px;
//     top: 16px;
//     left: 16px;
//   }
// `;

// const FullscreenButton = styled.button`
//   position: absolute;
//   bottom: 16px;
//   right: 16px;
//   background: rgba(0, 0, 0, 0.6);
//   border: none;
//   color: white;
//   width: 32px;
//   height: 32px;
//   border-radius: 6px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: background 0.3s ease;

//   &:hover {
//     background: rgba(0, 0, 0, 0.8);
//   }

//   &::before {
//     content: "⛶";
//     font-size: 18px;
//   }
// `;

// const ControlBar = styled.div`
//   position: absolute;
//   bottom: 0;
//   left: 0;
//   right: 0;
//   background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
//   padding: 16px;
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   opacity: ${(props) => (props.show ? 1 : 0)};
//   transition: opacity 0.3s ease;

//   @media (max-width: 768px) {
//     padding: 12px;
//   }
// `;

// const ProgressBar = styled.div`
//   flex: 1;
//   height: 4px;
//   background: rgba(255, 255, 255, 0.3);
//   border-radius: 2px;
//   position: relative;
//   cursor: pointer;
// `;

// const Progress = styled.div`
//   position: absolute;
//   left: 0;
//   top: 0;
//   height: 100%;
//   width: ${(props) => props.progress}%;
//   background: #dc2626;
//   border-radius: 2px;
//   transition: width 0.1s linear;
// `;

// const TimeDisplay = styled.div`
//   color: white;
//   font-size: 13px;
//   font-weight: 500;
//   min-width: 90px;

//   @media (max-width: 768px) {
//     font-size: 11px;
//     min-width: 70px;
//   }
// `;

// function WhySection() {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [showControls, setShowControls] = useState(false);
//   const [progress, setProgress] = useState(33); // 5:07 out of 15:28

//   const handlePlayClick = () => {
//     setIsPlaying(!isPlaying);
//     console.log("Video play/pause clicked");
//   };

//   const handleVideoHover = () => {
//     setShowControls(true);
//   };

//   const handleVideoLeave = () => {
//     if (!isPlaying) {
//       setShowControls(false);
//     }
//   };

//   return (
//     <WhyContainer>
//       <Title>Why Cupzo ?</Title>

//       <VideoContainer
//         onMouseEnter={handleVideoHover}
//         onMouseLeave={handleVideoLeave}
//       >
//         <VideoWrapper onClick={handlePlayClick}>
//           <VideoTitle>Sed malesuada felis vitae blandit molestie</VideoTitle>

//           <VideoContent>
//             {!isPlaying && (
//               <PlayButtonContainer>
//                 <PlayButton />
//                 <VideoTime>5:07 / 15:28</VideoTime>
//               </PlayButtonContainer>
//             )}
//           </VideoContent>

//           <FullscreenButton onClick={(e) => e.stopPropagation()} />

//           <ControlBar show={showControls || isPlaying}>
//             <ProgressBar>
//               <Progress progress={progress} />
//             </ProgressBar>
//             <TimeDisplay>5:07 / 15:28</TimeDisplay>
//           </ControlBar>
//         </VideoWrapper>
//       </VideoContainer>
//     </WhyContainer>
//   );
// }

// export default WhySection;

import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { COLORS, FONTS } from "../../common/Styles";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const WhyWrap = styled.section`
  padding: 72px 5% 64px;
  background: #fff6e5;

  @media (max-width: 768px) {
    padding: 48px 5% 44px;
  }

  @media (max-width: 480px) {
    padding: 40px 16px 36px;
  }
`;

const TopLabel = styled.div`
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  color: ${COLORS.menuHover};
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 10px;
  font-family: ${FONTS.primary};
`;

const Title = styled.h2`
  font-size: clamp(24px, 3vw, 36px);
  font-weight: 800;
  color: ${COLORS.text};
  text-align: center;
  margin-bottom: 8px;
  font-family: ${FONTS.primary};
  letter-spacing: -0.3px;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #777;
  font-size: 14px;
  margin-bottom: 40px;
  font-family: ${FONTS.primary};

  @media (max-width: 480px) {
    margin-bottom: 28px;
  }
`;

const VideoOuter = styled.div`
  max-width: 860px;
  margin: 0 auto;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 16px 56px rgba(49, 30, 1, 0.14);
  position: relative;
  animation: ${fadeUp} 0.5s ease both;
`;

const VideoWrapper = styled.div`
  position: relative;
  width: 100%;
  padding-bottom: 56.25%;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #f59e0b 100%);
  cursor: pointer;
  overflow: hidden;
`;

const VideoContent = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image:
    radial-gradient(
      circle at 20% 30%,
      rgba(139, 92, 246, 0.3) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 80% 70%,
      rgba(236, 72, 153, 0.3) 0%,
      transparent 50%
    );
`;

const PlayRing = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  z-index: 2;
`;

const PlayBtn = styled.button`
  width: 76px;
  height: 76px;
  background: rgba(255, 255, 255, 0.96);
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    transform 0.25s,
    box-shadow 0.25s;
  box-shadow: 0 6px 28px rgba(0, 0, 0, 0.18);

  &:hover {
    transform: scale(1.12);
    box-shadow: 0 10px 36px rgba(0, 0, 0, 0.24);
  }

  &::after {
    content: "";
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 13px 0 13px 24px;
    border-color: transparent transparent transparent #dc2626;
    margin-left: 5px;
  }

  @media (max-width: 480px) {
    width: 58px;
    height: 58px;

    &::after {
      border-width: 10px 0 10px 18px;
    }
  }
`;

const TimeChip = styled.div`
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  font-family: ${FONTS.primary};
  background: rgba(0, 0, 0, 0.45);
  padding: 5px 18px;
  border-radius: 20px;
  backdrop-filter: blur(8px);

  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

const VideoTitleChip = styled.div`
  position: absolute;
  top: 18px;
  left: 18px;
  color: #fff;
  font-size: 13px;
  font-family: ${FONTS.primary};
  font-weight: 500;
  background: rgba(0, 0, 0, 0.38);
  padding: 6px 14px;
  border-radius: 14px;
  backdrop-filter: blur(8px);
  max-width: 75%;
  z-index: 2;

  @media (max-width: 480px) {
    font-size: 11px;
    top: 12px;
    left: 12px;
    padding: 5px 10px;
  }
`;

const ControlBar = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
  padding: 14px 16px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  opacity: ${({ show }) => (show ? 1 : 0)};
  transition: opacity 0.25s;
  z-index: 2;
`;

const ProgressTrack = styled.div`
  flex: 1;
  height: 4px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 2px;
  position: relative;
  cursor: pointer;
  border-radius: 4px;
`;

const ProgressFill = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: ${({ progress }) => progress}%;
  background: #dc2626;
  border-radius: 4px;
  transition: width 0.1s linear;

  &::after {
    content: "";
    position: absolute;
    right: -5px;
    top: 50%;
    transform: translateY(-50%);
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #dc2626;
  }
`;

const TimeDisplay = styled.span`
  color: #fff;
  font-size: 12px;
  font-family: ${FONTS.primary};
  font-weight: 600;
  min-width: 80px;

  @media (max-width: 480px) {
    font-size: 10px;
    min-width: 65px;
  }
`;

const FSBtn = styled.button`
  background: rgba(0, 0, 0, 0.5);
  border: none;
  color: #fff;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  transition: background 0.2s;

  &:hover {
    background: rgba(0, 0, 0, 0.75);
  }
`;

/* Stats row below the video */
const StatsRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 48px;
  margin-top: 40px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    gap: 24px;
    margin-top: 28px;
  }
`;

const Stat = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 28px;
  font-weight: 800;
  color: ${COLORS.menuHover};
  font-family: ${FONTS.primary};
  line-height: 1.1;

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

const StatLabel = styled.div`
  font-size: 12px;
  color: #777;
  font-family: ${FONTS.primary};
  margin-top: 4px;
`;

function WhySection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [progress] = useState(33);

  return (
    <WhyWrap>
      <TopLabel>Our Story</TopLabel>
      <Title>Why Cupzo?</Title>
      <Subtitle>
        See how we're changing packaging for a greener tomorrow.
      </Subtitle>

      <VideoOuter
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => {
          if (!isPlaying) setShowControls(false);
        }}
      >
        <VideoWrapper onClick={() => setIsPlaying(!isPlaying)}>
          <VideoTitleChip>
            Sed malesuada felis vitae blandit molestie
          </VideoTitleChip>

          <VideoContent>
            {!isPlaying && (
              <PlayRing>
                <PlayBtn />
                <TimeChip>5:07 / 15:28</TimeChip>
              </PlayRing>
            )}
          </VideoContent>

          <ControlBar show={showControls || isPlaying}>
            <ProgressTrack>
              <ProgressFill progress={progress} />
            </ProgressTrack>
            <TimeDisplay>5:07 / 15:28</TimeDisplay>
            <FSBtn onClick={(e) => e.stopPropagation()}>⛶</FSBtn>
          </ControlBar>
        </VideoWrapper>
      </VideoOuter>

      <StatsRow>
        <Stat>
          <StatNumber>10K+</StatNumber>
          <StatLabel>Happy Customers</StatLabel>
        </Stat>
        <Stat>
          <StatNumber>500+</StatNumber>
          <StatLabel>Products</StatLabel>
        </Stat>
        <Stat>
          <StatNumber>100%</StatNumber>
          <StatLabel>Eco-Friendly</StatLabel>
        </Stat>
        <Stat>
          <StatNumber>4.9★</StatNumber>
          <StatLabel>Average Rating</StatLabel>
        </Stat>
      </StatsRow>
    </WhyWrap>
  );
}

export default WhySection;
