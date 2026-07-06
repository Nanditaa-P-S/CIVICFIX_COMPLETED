import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  background: #F1F5F9;
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px;
`;

export const Title = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: #0F172A;
`;

export const SubTitle = styled.p`
  font-size: 14px;
  color: #6B7280;
  margin-top: 4px;
  margin-bottom: 28px;
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const StatCard = styled.div`
  background: #fff;
  border: 0.5px solid #E5E7EB;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
`;

export const StatNum = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: ${({ color }) => color || '#0F172A'};
`;

export const StatLabel = styled.div`
  font-size: 12px;
  color: #6B7280;
  margin-top: 4px;
`;

export const SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #0F172A;
  margin-bottom: 16px;
`;

export const Grid = styled.div`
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

export const Card = styled.div`
  background: #fff;
  border: 0.5px solid #E5E7EB;
  border-radius: 12px;
  padding: 20px;
  transition: border 0.2s;

  &:hover {
    border-color: #9CA3AF;
  }
`;

export const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`;

export const CardCategory = styled.div`
  font-size: 11px;
  font-weight: 500;
  color: #6B7280;
  background: #F1F5F9;
  padding: 3px 8px;
  border-radius: 20px;
`;

export const CardStatus = styled.div`
  font-size: 11px;
  font-weight: 600;
  color: ${({ color }) => color};
  text-transform: capitalize;
`;

export const CardTitle = styled.h3`
  font-size: 15px;
  font-weight: 600;
  color: #0F172A;
  margin-bottom: 8px;
`;

export const CardLocation = styled.div`
  font-size: 12px;
  color: #6B7280;
  margin-bottom: 4px;
`;

export const CardDate = styled.div`
  font-size: 11px;
  color: #9CA3AF;
  margin-bottom: 16px;
`;

export const ActionBtn = styled.button`
  width: 100%;
  padding: 10px;
  background: ${({ green }) => (green ? '#0F172A' : '#0F172A')};
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${({ green }) => (green ? '#10B981' : '#1E293B')};
  }
`;

export const CompleteForm = styled.div`
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const CompleteLabel = styled.label`
  font-size: 12px;
  font-weight: 500;
  color: #0F172A;
`;

export const CompleteTextarea = styled.textarea`
  padding: 10px 14px;
  border: 0.5px solid #E5E7EB;
  border-radius: 8px;
  font-size: 13px;
  color: #0F172A;
  background: #F9FAFB;
  outline: none;
  resize: vertical;
  font-family: inherit;

  &:focus {
    border-color: #0F172A;
    background: #fff;
  }
`;

export const FileLabel = styled.label`
  display: block;
  padding: 10px 14px;
  border: 0.5px dashed #9CA3AF;
  border-radius: 8px;
  font-size: 12px;
  color: #6B7280;
  cursor: pointer;
  text-align: center;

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
  max-height: 150px;
  object-fit: cover;
  border-radius: 8px;
  border: 0.5px solid #E5E7EB;
`;

export const SubmitBtn = styled.button`
  width: 100%;
  padding: 10px;
  background: #10B981;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #059669;
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #6B7280;
  font-size: 15px;
  background: #fff;
  border-radius: 12px;
  border: 0.5px solid #E5E7EB;
`;