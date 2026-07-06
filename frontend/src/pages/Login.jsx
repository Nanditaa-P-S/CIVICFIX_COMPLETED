import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import {
  Page,
  Container,
  LeftSide,
  LogoText,
  LogoSpan,
  Tagline,
  TaglineSub,
  RightSide,
  Card,
  CardTitle,
  CardSub,
  Form,
  FormGroup,
  Label,
  Input,
  SubmitBtn,
  BottomText,
  StyledLink,
  Divider,
} from './LoginStyles';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(formData.email, formData.password);
      toast.success('Welcome back!');
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'officer') navigate('/officer');
      else navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Container>
        <LeftSide>
          <LogoText>Civic<LogoSpan>Fix</LogoSpan></LogoText>
          <Tagline>Welcome back!</Tagline>
          <TaglineSub>Log in to track your complaints and stay updated on civic issues in your area.</TaglineSub>
        </LeftSide>

        <RightSide>
          <Card>
            <CardTitle>Log in</CardTitle>
            <CardSub>Enter your credentials to continue</CardSub>

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label>Email address</Label>
                <Input
                  type='email'
                  name='email'
                  placeholder='you@example.com'
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Password</Label>
                <Input
                  type='password'
                  name='password'
                  placeholder='Enter your password'
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <SubmitBtn type='submit' disabled={loading}>
                {loading ? 'Logging in...' : 'Log in'}
              </SubmitBtn>
            </Form>

            <Divider />

            <BottomText>
              Don't have an account?{' '}
              <StyledLink as={Link} to='/register'>
                Register here
              </StyledLink>
            </BottomText>
          </Card>
        </RightSide>
      </Container>
    </Page>
  );
};

export default Login;