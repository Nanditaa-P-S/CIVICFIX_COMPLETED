import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  background-image: url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  position: relative;
`;

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(10, 15, 35, 0.75);
  z-index: 0;
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  border-bottom: 0.5px solid rgba(255,255,255,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(10,15,35,0.6);
  backdrop-filter: blur(12px);

  @media (max-width: 768px) {
    padding: 16px 20px;
    flex-wrap: wrap;
    gap: 12px;
  }
`;

export const Logo = styled.div`
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.5px;
`;

export const LogoSpan = styled.span`
  color: #2563eb;
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 28px;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const NavLink = styled.span`
  color: rgba(255,255,255,0.65);
  font-size: 14px;
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: #fff;
  }
`;

export const NavBtns = styled.div`
  display: flex;
  gap: 10px;
`;

export const BtnGhost = styled.button`
  background: rgba(255,255,255,0.08);
  border: 0.5px solid rgba(255,255,255,0.2);
  color: #fff;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(255,255,255,0.15);
  }
`;

export const BtnPrimary = styled.button`
  background: #2563eb;
  border: none;
  color: #fff;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;

  &:hover {
    background: #1d4ed8;
  }
`;

export const Hero = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 80px 40px 60px;
  position: relative;
  z-index: 1;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 968px) {
    flex-direction: column;
    padding: 40px 20px;
  }
`;

export const HeroLeft = styled.div`
  flex: 1;
`;

export const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(37,99,235,0.2);
  border: 0.5px solid rgba(37,99,235,0.5);
  color: #93c5fd;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  margin-bottom: 20px;
`;

export const BadgeDot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #2563eb;
`;

export const HeroTitle = styled.h1`
  font-size: 52px;
  font-weight: 700;
  color: #fff;
  line-height: 1.1;
  letter-spacing: -1px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 34px;
  }
`;

export const HeroSpan = styled.span`
  color: #60a5fa;
`;

export const HeroDesc = styled.p`
  color: rgba(255,255,255,0.6);
  font-size: 16px;
  line-height: 1.7;
  max-width: 460px;
  margin-bottom: 32px;
`;

export const HeroBtns = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`;

export const BtnBig = styled.button`
  background: #2563eb;
  color: #fff;
  border: none;
  padding: 13px 26px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #1d4ed8;
  }
`;

export const BtnOutline = styled.button`
  background: rgba(255,255,255,0.08);
  color: #fff;
  border: 0.5px solid rgba(255,255,255,0.25);
  padding: 13px 26px;
  border-radius: 10px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(255,255,255,0.15);
  }
`;

export const Stats = styled.div`
  display: flex;
  gap: 32px;
  margin-top: 40px;

  @media (max-width: 768px) {
    gap: 20px;
  }
`;

export const StatItem = styled.div``;

export const StatNum = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #fff;
`;

export const StatLabel = styled.div`
  font-size: 12px;
  color: rgba(255,255,255,0.45);
  margin-top: 2px;
`;

export const HeroRight = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 380px;

  @media (max-width: 968px) {
    max-width: 100%;
    width: 100%;
  }
`;

export const GlassCard = styled.div`
  background: rgba(255,255,255,0.07);
  border: 0.5px solid rgba(255,255,255,0.15);
  border-radius: 16px;
  padding: 18px;
  backdrop-filter: blur(16px);
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
`;

export const CardIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
`;

export const CardInfo = styled.div`
  flex: 1;
`;

export const CardTitle = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: #fff;
`;

export const CardSub = styled.div`
  font-size: 11px;
  color: rgba(255,255,255,0.45);
  margin-top: 2px;
`;

export const StatusRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const StatusBadge = styled.span`
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 600;

  ${({ type }) => type === 'submitted' && `
    background: rgba(245,158,11,0.2);
    color: #fbbf24;
  `}
  ${({ type }) => type === 'progress' && `
    background: rgba(59,130,246,0.2);
    color: #60a5fa;
  `}
  ${({ type }) => type === 'completed' && `
    background: rgba(16,185,129,0.2);
    color: #34d399;
  `}
  ${({ type }) => type === 'assigned' && `
    background: rgba(139,92,246,0.2);
    color: #a78bfa;
  `}
`;

export const ProgressBar = styled.div`
  height: 4px;
  background: rgba(255,255,255,0.1);
  border-radius: 4px;
  margin-top: 12px;
`;

export const ProgressFill = styled.div`
  height: 100%;
  border-radius: 4px;
  width: ${({ width }) => width};
  background: ${({ color }) => color};
`;

export const MiniRow = styled.div`
  display: flex;
  gap: 8px;
`;

export const MiniStat = styled.div`
  flex: 1;
  background: rgba(255,255,255,0.06);
  border-radius: 10px;
  padding: 10px;
  text-align: center;
`;

export const MiniNum = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #fff;
`;

export const MiniLabel = styled.div`
  font-size: 10px;
  color: rgba(255,255,255,0.4);
  margin-top: 3px;
`;

export const HowItWorks = styled.section`
  padding: 80px 40px;
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 50px 20px;
  }
`;

export const SectionLabel = styled.div`
  font-size: 12px;
  color: #60a5fa;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 10px;
`;

export const SectionTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.5px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

export const StepsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const StepCard = styled.div`
  background: rgba(255,255,255,0.06);
  border: 0.5px solid rgba(255,255,255,0.1);
  border-radius: 14px;
  padding: 24px;
  backdrop-filter: blur(10px);
  transition: border 0.2s;

  &:hover {
    border-color: rgba(255,255,255,0.25);
  }
`;

export const StepNum = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: rgba(96,165,250,0.5);
  margin-bottom: 12px;
`;

export const StepTitle = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
`;

export const StepDesc = styled.div`
  font-size: 13px;
  color: rgba(255,255,255,0.5);
  line-height: 1.6;
`;

export const Features = styled.section`
  padding: 80px 40px;
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 50px 20px;
  }
`;

export const FeatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 568px) {
    grid-template-columns: 1fr;
  }
`;

export const FeatCard = styled.div`
  background: rgba(255,255,255,0.05);
  border: 0.5px solid rgba(255,255,255,0.1);
  border-radius: 14px;
  padding: 22px;
  backdrop-filter: blur(10px);
  transition: all 0.2s;

  &:hover {
    background: rgba(255,255,255,0.09);
    border-color: rgba(255,255,255,0.2);
  }
`;

export const FeatIcon = styled.div`
  font-size: 22px;
  margin-bottom: 12px;
`;

export const FeatTitle = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
`;

export const FeatDesc = styled.div`
  font-size: 13px;
  color: rgba(255,255,255,0.5);
  line-height: 1.6;
`;

export const About = styled.section`
  padding: 80px 40px;
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;

  @media (max-width: 768px) {
    padding: 50px 20px;
  }
`;

export const AboutText = styled.p`
  font-size: 16px;
  color: rgba(255,255,255,0.6);
  line-height: 1.8;
`;

export const Footer = styled.footer`
  padding: 24px 40px;
  border-top: 0.5px solid rgba(255,255,255,0.08);
  position: relative;
  z-index: 1;
  text-align: center;
`;

export const FooterText = styled.p`
  font-size: 13px;
  color: rgba(255,255,255,0.35);
`;