import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import {
  Nav,
  NavInner,
  Logo,
  LogoSpan,
  NavRight,
  UserInfo,
  UserName,
  UserRole,
  LogoutBtn,
} from './NavbarStyles';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/');
  };

  return (
    <Nav>
      <NavInner>
        <Logo>Civic<LogoSpan>Fix</LogoSpan></Logo>
        <NavRight>
          <UserInfo>
            <UserName>{user?.name}</UserName>
            <UserRole>{user?.role}</UserRole>
          </UserInfo>
          <LogoutBtn onClick={handleLogout}>Logout</LogoutBtn>
        </NavRight>
      </NavInner>
    </Nav>
  );
};

export default Navbar;