import { useNavigate } from 'react-router-dom';
import {
  Page,
  Overlay,
  Nav,
  Logo,
  LogoSpan,
  NavLinks,
  NavLink,
  NavBtns,
  BtnGhost,
  BtnPrimary,
  Hero,
  HeroLeft,
  Badge,
  BadgeDot,
  HeroTitle,
  HeroSpan,
  HeroDesc,
  HeroBtns,
  BtnBig,
  BtnOutline,
  Stats,
  StatItem,
  StatNum,
  StatLabel,
  HowItWorks,
  SectionLabel,
  SectionTitle,
  StepsRow,
  StepCard,
  StepNum,
  StepTitle,
  StepDesc,
  Features,
  FeatGrid,
  FeatCard,
  FeatIcon,
  FeatTitle,
  FeatDesc,
  About,
  AboutText,
  Footer,
  FooterText,
} from './LandingStyles';

const Landing = () => {
  const navigate = useNavigate();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Page>
      <Overlay />

      <Nav>
        <Logo>Civic<LogoSpan>Fix</LogoSpan></Logo>
        <NavLinks>
          <NavLink onClick={() => scrollTo('how-it-works')}>How it works</NavLink>
          <NavLink onClick={() => scrollTo('features')}>Features</NavLink>
          <NavLink onClick={() => scrollTo('about')}>About</NavLink>
        </NavLinks>
        <NavBtns>
          <BtnGhost onClick={() => navigate('/login')}>Log in</BtnGhost>
          <BtnPrimary onClick={() => navigate('/register')}>Report an issue</BtnPrimary>
        </NavBtns>
      </Nav>

      <Hero>
        <HeroLeft>
          <Badge><BadgeDot />Now live in your city</Badge>
          <HeroTitle>Fix your city.<br />One <HeroSpan>complaint</HeroSpan><br />at a time.</HeroTitle>
          <HeroDesc>CivicFix connects citizens with local authorities to resolve civic issues fast — roads, water, power, and more. Transparent. Trackable. Real.</HeroDesc>
          <HeroBtns>
            <BtnBig onClick={() => navigate('/register')}>Report a problem</BtnBig>
            <BtnOutline onClick={() => scrollTo('how-it-works')}>See how it works</BtnOutline>
          </HeroBtns>
          <Stats>
            <StatItem><StatNum>2.4k</StatNum><StatLabel>Issues resolved</StatLabel></StatItem>
            <StatItem><StatNum>98%</StatNum><StatLabel>Satisfaction rate</StatLabel></StatItem>
            <StatItem><StatNum>48h</StatNum><StatLabel>Avg response time</StatLabel></StatItem>
          </Stats>
        </HeroLeft>

              </Hero>

      <HowItWorks id='how-it-works'>
        <SectionLabel>How it works</SectionLabel>
        <SectionTitle>Simple. Fast. Effective.</SectionTitle>
        <StepsRow>
          <StepCard>
            <StepNum>01</StepNum>
            <StepTitle>Report an issue</StepTitle>
            <StepDesc>Upload a photo, enter your location and describe the problem. Done in under 2 minutes.</StepDesc>
          </StepCard>
          <StepCard>
            <StepNum>02</StepNum>
            <StepTitle>Admin assigns officer</StepTitle>
            <StepDesc>Our admin reviews your complaint and assigns the right officer based on the issue type.</StepDesc>
          </StepCard>
          <StepCard>
            <StepNum>03</StepNum>
            <StepTitle>Officer fixes it</StepTitle>
            <StepDesc>The assigned officer works on the issue and uploads photo proof of the fix.</StepDesc>
          </StepCard>
          <StepCard>
            <StepNum>04</StepNum>
            <StepTitle>You get notified</StepTitle>
            <StepDesc>Once verified by admin, you can see the before & after photos and resolution details.</StepDesc>
          </StepCard>
        </StepsRow>
      </HowItWorks>

      <Features id='features'>
        <SectionLabel>Features</SectionLabel>
        <SectionTitle>Built for citizens. Loved by cities.</SectionTitle>
        <FeatGrid>
          <FeatCard>
            <FeatIcon>📸</FeatIcon>
            <FeatTitle>Photo proof</FeatTitle>
            <FeatDesc>Upload before & after images. Every complaint is documented with visual evidence.</FeatDesc>
          </FeatCard>
          <FeatCard>
            <FeatIcon>📍</FeatIcon>
            <FeatTitle>Live location</FeatTitle>
            <FeatDesc>Auto-detect your GPS location or drop a pin. Officers find the spot instantly.</FeatDesc>
          </FeatCard>
          <FeatCard>
            <FeatIcon>🔔</FeatIcon>
            <FeatTitle>Real-time updates</FeatTitle>
            <FeatDesc>Track your complaint from submitted to completed. Get notified at every step.</FeatDesc>
          </FeatCard>
          <FeatCard>
            <FeatIcon>👤</FeatIcon>
            <FeatTitle>Stay anonymous</FeatTitle>
            <FeatDesc>Not comfortable sharing your name? File complaints anonymously with full privacy.</FeatDesc>
          </FeatCard>
          <FeatCard>
            <FeatIcon>🛡️</FeatIcon>
            <FeatTitle>Admin verified</FeatTitle>
            <FeatDesc>Every resolution is reviewed and verified by an admin before marking complete.</FeatDesc>
          </FeatCard>
          <FeatCard>
            <FeatIcon>📊</FeatIcon>
            <FeatTitle>Full transparency</FeatTitle>
            <FeatDesc>See who is assigned, what they did, and when — full audit trail for every issue.</FeatDesc>
          </FeatCard>
        </FeatGrid>
      </Features>

      <About id='about'>
        <SectionLabel>About</SectionLabel>
        <SectionTitle>Why CivicFix?</SectionTitle>
        <AboutText>
          CivicFix was built to bridge the gap between citizens and local authorities.
          Too many civic issues go unresolved because there's no easy way to report them
          or track what happens next. We built CivicFix to change that — a transparent,
          trackable, and accountable system for every citizen.
        </AboutText>
      </About>

      <Footer>
        <FooterText>© 2024 CivicFix. Built for better cities.</FooterText>
      </Footer>
    </Page>
  );
};

export default Landing;