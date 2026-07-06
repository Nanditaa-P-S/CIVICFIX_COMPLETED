import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  background: #F1F5F9;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Container = styled.div`
  display: flex;
  width: 100%;
  max-width: 900px;
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  border: 0.5px solid #E5E7EB;
  margin: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const LeftSide = styled.div`
  flex: 1;
  background: #0F172A;
  padding: 50px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 30px 24px;
  }
`;

export const LogoText = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 40px;
`;

export const LogoSpan = styled.span`
  color: #2563EB;
`;

export const Tagline = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 16px;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

export const TaglineSub = styled.p`
  font-size: 14px;
  color: rgba(255,255,255,0.5);
  line-height: 1.7;
`;

export const RightSide = styled.div`
  flex: 1;
  padding: 50px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 30px 24px;
  }
`;

export const Card = styled.div`
  width: 100%;
`;

export const CardTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #0F172A;
  margin-bottom: 6px;
`;

export const CardSub = styled.p`
  font-size: 14px;
  color: #6B7280;
  margin-bottom: 28px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: #0F172A;
`;

export const Input = styled.input`
  padding: 10px 14px;
  border: 0.5px solid #E5E7EB;
  border-radius: 8px;
  font-size: 14px;
  color: #0F172A;
  background: #F9FAFB;
  outline: none;
  transition: border 0.2s;

  &:focus {
    border-color: #0F172A;
    background: #fff;
  }

  &::placeholder {
    color: #9CA3AF;
  }
`;

export const Select = styled.select`
  padding: 10px 14px;
  border: 0.5px solid #E5E7EB;
  border-radius: 8px;
  font-size: 14px;
  color: #0F172A;
  background: #F9FAFB;
  outline: none;
  cursor: pointer;
  transition: border 0.2s;

  &:focus {
    border-color: #0F172A;
    background: #fff;
  }
`;

export const SubmitBtn = styled.button`
  padding: 12px;
  background: #0F172A;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  transition: background 0.2s;

  &:hover {
    background: #1E293B;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Divider = styled.div`
  height: 0.5px;
  background: #E5E7EB;
  margin: 20px 0;
`;

export const BottomText = styled.p`
  font-size: 13px;
  color: #6B7280;
  text-align: center;
`;

export const StyledLink = styled.a`
  color: #0F172A;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
`;