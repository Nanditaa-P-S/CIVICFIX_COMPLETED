import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
  Page,
  Container,
  BackBtn,
  Title,
  SubTitle,
  Card,
  Form,
  FormGroup,
  Label,
  Input,
  Select,
  Textarea,
  FileLabel,
  FileInput,
  FilePreview,
  CheckRow,
  Checkbox,
  CheckLabel,
  SubmitBtn,
} from './SubmitComplaintStyles';

const SubmitComplaint = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    is_anonymous: false,
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('category', formData.category);
      data.append('location', formData.location);
      data.append('is_anonymous', formData.is_anonymous);
      if (image) data.append('image', image);

      await API.post('/complaints/submit', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Complaint submitted successfully!');
      navigate('/dashboard');
    } catch {
      toast.error('Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Navbar />
      <Container>
        <BackBtn onClick={() => navigate('/dashboard')}>← Back</BackBtn>
        <Title>Report an issue</Title>
        <SubTitle>Fill in the details below to submit your complaint</SubTitle>

        <Card>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Title</Label>
              <Input
                type='text'
                name='title'
                placeholder='Brief title of the issue'
                value={formData.title}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Category</Label>
              <Select name='category' value={formData.category} onChange={handleChange} required>
                <option value=''>Select category</option>
                <option value='Road'>Road</option>
                <option value='Water'>Water</option>
                <option value='Electricity'>Electricity</option>
                <option value='Sanitation'>Sanitation</option>
                <option value='Other'>Other</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Location</Label>
              <Input
                type='text'
                name='location'
                placeholder='Street name, area, landmark...'
                value={formData.location}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Description</Label>
              <Textarea
                name='description'
                placeholder='Describe the issue in detail...'
                value={formData.description}
                onChange={handleChange}
                rows={4}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Upload photo</Label>
              <FileLabel>
                {preview ? 'Change photo' : 'Click to upload photo'}
                <FileInput type='file' accept='image/*' onChange={handleImage} />
              </FileLabel>
              {preview && <FilePreview src={preview} alt='preview' />}
            </FormGroup>

            <CheckRow>
              <Checkbox
                type='checkbox'
                name='is_anonymous'
                checked={formData.is_anonymous}
                onChange={handleChange}
              />
              <CheckLabel>Submit anonymously</CheckLabel>
            </CheckRow>

            <SubmitBtn type='submit' disabled={loading}>
              {loading ? 'Submitting...' : 'Submit complaint'}
            </SubmitBtn>
          </Form>
        </Card>
      </Container>
    </Page>
  );
};

export default SubmitComplaint;