import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, TextField, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import styled from 'styled-components';

const SectionWrapper = styled(Box)`
  padding: 60px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const ContentWrapper = styled(Box)`
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  padding: 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 60px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
`;

const LeftSection = styled(Box)`
  flex: 1;
`;

const Badge = styled(Box)`
  background-color: #ff6b6b;
  color: #fff;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
`;

const DiscountText = styled(Typography)`
  font-size: 36px;
  font-weight: 700;
  line-height: 1;
`;

const OffText = styled(Typography)`
  font-size: 16px;
  font-weight: 500;
`;

const Title = styled(Typography)`
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin-bottom: 16px;
  line-height: 1.3;
`;

const FormWrapper = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 400px;
`;

const StyledTextField = styled(TextField)`
  .MuiOutlinedInput-root {
    background-color: #fff;
    border-radius: 8px;
    
    fieldset {
      border: 1px solid #e0e0e0;
    }
    
    &:hover fieldset {
      border-color: #8bc34a;
    }
    
    &.Mui-focused fieldset {
      border-color: #8bc34a;
    }
  }
`;

const RegisterButton = styled(Button)`
  background-color: #8bc34a !important;
  color: #fff !important;
  padding: 14px 32px !important;
  border-radius: 8px !important;
  text-transform: none !important;
  font-weight: 600 !important;
  font-size: 16px !important;
  
  &:hover {
    background-color: #7cb342 !important;
  }
`;

const RightSection = styled(Box)`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const TimerWrapper = styled(Box)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 32px;
  text-align: center;
  color: #fff;
`;

const TimerLabel = styled(Typography)`
  font-size: 16px;
  margin-bottom: 16px;
  opacity: 0.9;
`;

const TimerDisplay = styled(Box)`
  display: flex;
  gap: 16px;
  justify-content: center;
`;

const TimeUnit = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const TimeValue = styled(Box)`
  background-color: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  padding: 16px 20px;
  border-radius: 12px;
  font-size: 32px;
  font-weight: 700;
  min-width: 70px;
`;

const TimeLabel = styled(Typography)`
  font-size: 12px;
  margin-top: 8px;
  opacity: 0.8;
`;

const MemberRegistration = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 10,
    minutes: 56,
    seconds: 21
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        let { hours, minutes, seconds } = prevTime;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              clearInterval(timer);
              return { hours: 0, minutes: 0, seconds: 0 };
            }
          }
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (value) => value.toString().padStart(2, '0');

  return (
    <SectionWrapper>
      <Container maxWidth="xl">
        <ContentWrapper>
          <LeftSection>
            <Badge>
              <DiscountText>10%</DiscountText>
              <OffText>OFF</OffText>
            </Badge>
            <Title>
              For new member sign up at the first time
            </Title>
            <FormWrapper>
              <StyledTextField
                placeholder="Email address"
                defaultValue="johndoe@gmail.com"
                variant="outlined"
                fullWidth
              />
              <StyledTextField
                placeholder="Password"
                type="password"
                helperText="Maximum 8 characters"
                variant="outlined"
                fullWidth
              />
              <RegisterButton endIcon={<ArrowForward />}>
                Register Now
              </RegisterButton>
            </FormWrapper>
          </LeftSection>

          <RightSection>
            <TimerWrapper>
              <TimerLabel>Expires in:</TimerLabel>
              <TimerDisplay>
                <TimeUnit>
                  <TimeValue>{formatTime(timeLeft.hours)}</TimeValue>
                  <TimeLabel>Hours</TimeLabel>
                </TimeUnit>
                <Box sx={{ fontSize: '32px', fontWeight: 700, alignSelf: 'center', mb: 2 }}>:</Box>
                <TimeUnit>
                  <TimeValue>{formatTime(timeLeft.minutes)}</TimeValue>
                  <TimeLabel>Minutes</TimeLabel>
                </TimeUnit>
                <Box sx={{ fontSize: '32px', fontWeight: 700, alignSelf: 'center', mb: 2 }}>:</Box>
                <TimeUnit>
                  <TimeValue>{formatTime(timeLeft.seconds)}</TimeValue>
                  <TimeLabel>Seconds</TimeLabel>
                </TimeUnit>
              </TimerDisplay>
            </TimerWrapper>
          </RightSection>
        </ContentWrapper>
      </Container>
    </SectionWrapper>
  );
};

export default MemberRegistration;
