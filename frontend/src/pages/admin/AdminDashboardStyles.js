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

export const Title = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: #0F172A;
`;

export const SubTitle = styled.p`
  font-size: 14px;
  color: #6B7280;
  margin-top: 4px;
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  margin-bottom: 32px;

  @media (max-width: 968px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 568px) {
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

export const TableWrapper = styled.div`
  background: #fff;
  border: 0.5px solid #E5E7EB;
  border-radius: 12px;
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 700px;
`;

export const Th = styled.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  color: #6B7280;
  border-bottom: 0.5px solid #E5E7EB;
  background: #F9FAFB;
`;

export const Td = styled.td`
  padding: 12px 16px;
  font-size: 13px;
  color: #0F172A;
  border-bottom: 0.5px solid #F1F5F9;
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

export const ActionBtn = styled.button`
  padding: 6px 14px;
  background: #0F172A;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #1E293B;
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