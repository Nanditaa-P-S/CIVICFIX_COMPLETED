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

export const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 16px;
`;

export const Greeting = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: #0F172A;
`;

export const GreetingSub = styled.p`
  font-size: 14px;
  color: #6B7280;
  margin-top: 4px;
`;

export const ReportBtn = styled.button`
  padding: 10px 20px;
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

export const ComplaintGrid = styled.div`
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
  text-transform: capitalize;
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

export const ProgressTrack = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 4px;
`;

export const ProgressStep = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
`;

export const StepDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ active }) => (active ? '#10B981' : '#E5E7EB')};
  margin-bottom: 4px;
  transition: background 0.3s;
`;

export const StepLabel = styled.div`
  font-size: 9px;
  color: ${({ active }) => (active ? '#0F172A' : '#9CA3AF')};
  text-align: center;
  text-transform: capitalize;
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