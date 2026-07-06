import styled from 'styled-components';

export const Nav = styled.nav`
  background: #fff;
  border-bottom: 0.5px solid #E5E7EB;
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const NavInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Logo = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #0F172A;
`;

export const LogoSpan = styled.span`
  color: #2563EB;
`;

export const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const UserInfo = styled.div`
  text-align: right;

  @media (max-width: 480px) {
    display: none;
  }
`;

export const UserName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #0F172A;
`;

export const UserRole = styled.div`
  font-size: 11px;
  color: #6B7280;
  text-transform: capitalize;
`;

export const LogoutBtn = styled.button`
  padding: 8px 16px;
  background: #0F172A;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #1E293B;
  }
`;