import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  background: #F1F5F9;
`;

export const Container = styled.div`
  max-width: 1000px;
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
  margin-bottom: 24px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: #fff;
  border: 0.5px solid #E5E7EB;
  border-radius: 12px;
  padding: 24px;
`;

export const CardTitle = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #0F172A;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 0.5px solid #E5E7EB;
`;

export const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 8px 0;
  border-bottom: 0.5px solid #F1F5F9;
  gap: 12px;
`;

export const InfoLabel = styled.div`
  font-size: 12px;
  color: #6B7280;
  font-weight: 500;
  min-width: 100px;
`;

export const InfoValue = styled.div`
  font-size: 13px;
  color: #0F172A;
  text-align: right;
  flex: 1;
`;

export const StatusBadge = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${({ color }) => color};
  background: ${({ color }) => color}18;
  padding: 3px 8px;
  border-radius: 20px;
  text-transform: capitalize;
`;

export const ComplaintImage = styled.img`
  width: 100%;
  max-height: 220px;
  object-fit: cover;
  border-radius: 8px;
  margin-top: 16px;
  border: 0.5px solid #E5E7EB;
`;

export const OfficerSelect = styled.select`
  width: 100%;
  padding: 10px 14px;
  border: 0.5px solid #E5E7EB;
  border-radius: 8px;
  font-size: 14px;
  color: #0F172A;
  background: #F9FAFB;
  outline: none;
  margin-bottom: 12px;
  cursor: pointer;
`;

export const AssignBtn = styled.button`
  width: 100%;
  padding: 11px;
  background: #0F172A;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #1E293B;
  }
`;

export const VerifyBtn = styled.button`
  flex: 1;
  padding: 11px;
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

export const RejectBtn = styled.button`
  flex: 1;
  padding: 11px;
  background: #fff;
  color: #EF4444;
  border: 0.5px solid #EF4444;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #EF4444;
    color: #fff;
  }
`;

export const BtnRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 16px;
`;

export const ResolutionCard = styled.div`
  background: #fff;
  border: 0.5px solid #E5E7EB;
  border-radius: 12px;
  padding: 24px;
`;

export const ResolutionTitle = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #0F172A;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 0.5px solid #E5E7EB;
`;

export const NoteText = styled.p`
  font-size: 13px;
  color: #374151;
  line-height: 1.6;
  margin-top: 12px;
`;