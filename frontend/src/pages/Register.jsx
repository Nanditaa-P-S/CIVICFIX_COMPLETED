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
  Select,
  SubmitBtn,
  BottomText,
  StyledLink,
  Divider,
} from './RegisterStyles';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
    officer_type: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await register(
        formData.name,
        formData.email,
        formData.password,
        formData.role,
        formData.officer_type
      );
      toast.success('Account created successfully!');
      if (user.role === 'officer') navigate('/officer');
      else navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Container>
        <LeftSide>
          <LogoText>Civic<LogoSpan>Fix</LogoSpan></LogoText>
          <Tagline>Join CivicFix today!</Tagline>
          <TaglineSub>Report civic issues, track resolutions, and help make your city better for everyone.</TaglineSub>
        </LeftSide>

        <RightSide>
          <Card>
            <CardTitle>Create account</CardTitle>
            <CardSub>Fill in your details to get started</CardSub>

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label>Full name</Label>
                <Input
                  type='text'
                  name='name'
                  placeholder='Your full name'
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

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
                  placeholder='Create a password'
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Role</Label>
                <Select name='role' value={formData.role} onChange={handleChange}>
                  <option value='user'>Citizen</option>
                  <option value='officer'>Officer</option>
                </Select>
              </FormGroup>

              {formData.role === 'officer' && (
                <FormGroup>
                  <Label>Officer type</Label>
                  <Select name='officer_type' value={formData.officer_type} onChange={handleChange}>
                    <option value=''>Select type</option>
                    <option value='plumber'>Plumber</option>
                    <option value='electrician'>Electrician</option>
                    <option value='road_worker'>Road Worker</option>
                    <option value='sanitation'>Sanitation</option>
                  </Select>
                </FormGroup>
              )}

              <SubmitBtn type='submit' disabled={loading}>
                {loading ? 'Creating account...' : 'Create account'}
              </SubmitBtn>
            </Form>

            <Divider />

            <BottomText>
              Already have an account?{' '}
              <StyledLink as={Link} to='/login'>
                Log in here
              </StyledLink>
            </BottomText>
          </Card>
        </RightSide>
      </Container>
    </Page>
  );
};

export default Register;