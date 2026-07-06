import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  background: #F1F5F9;
`;

export const Container = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: 32px 24px;
`;

export const BackBtn = styled.button`
  background: none;
  border: none;
  color: #6B7280;
  font-size: 14px;
  cursor: pointer;
  margin-bottom: 16px;
  padding: 0;

  &:hover {
    color: #0F172A;
  }
`;

export const Title = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: #0F172A;
  margin-bottom: 6px;
`;

export const SubTitle = styled.p`
  font-size: 14px;
  color: #6B7280;
  margin-bottom: 24px;
`;

export const Card = styled.div`
  background: #fff;
  border: 0.5px solid #E5E7EB;
  border-radius: 16px;
  padding: 32px;

  @media (max-width: 480px) {
    padding: 20px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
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

  &:focus {
    border-color: #0F172A;
    background: #fff;
  }
`;

export const Textarea = styled.textarea`
  padding: 10px 14px;
  border: 0.5px solid #E5E7EB;
  border-radius: 8px;
  font-size: 14px;
  color: #0F172A;
  background: #F9FAFB;
  outline: none;
  resize: vertical;
  font-family: inherit;
  transition: border 0.2s;

  &:focus {
    border-color: #0F172A;
    background: #fff;
  }

  &::placeholder {
    color: #9CA3AF;
  }
`;

export const FileLabel = styled.label`
  display: block;
  padding: 12px 14px;
  border: 0.5px dashed #9CA3AF;
  border-radius: 8px;
  font-size: 13px;
  color: #6B7280;
  cursor: pointer;
  text-align: center;
  transition: border 0.2s;

  &:hover {
    border-color: #0F172A;
    color: #0F172A;
  }
`;

export const FileInput = styled.input`
  display: none;
`;

export const FilePreview = styled.img`
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-top: 8px;
  border: 0.5px solid #E5E7EB;
`;

export const CheckRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #0F172A;
`;

export const CheckLabel = styled.label`
  font-size: 13px;
  color: #374151;
  cursor: pointer;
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
  transition: background 0.2s;

  &:hover {
    background: #10B981;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;