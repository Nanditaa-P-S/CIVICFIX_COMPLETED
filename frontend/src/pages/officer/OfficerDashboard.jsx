import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
  Page,
  Container,
  Title,
  SubTitle,
  StatsRow,
  StatCard,
  StatNum,
  StatLabel,
  SectionTitle,
  Grid,
  Card,
  CardTop,
  CardCategory,
  CardStatus,
  CardTitle,
  CardLocation,
  CardDate,
  ActionBtn,
  CompleteForm,
  CompleteLabel,
  CompleteTextarea,
  FileLabel,
  FileInput,
  FilePreview,
  SubmitBtn,
  EmptyState,
} from './OfficerDashboardStyles';

const getStatusColor = (status) => {
  if (status === 'assigned') return '#8B5CF6';
  if (status === 'progress') return '#3B82F6';
  if (status === 'pending_verification') return '#F59E0B';
  if (status === 'completed') return '#10B981';
  return '#6B7280';
};

const OfficerDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(null);
  const [notes, setNotes] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await API.get('/officer/assigned');
      setComplaints(res.data);
    } catch (err) {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  const handleStart = async (id) => {
    try {
      await API.put(`/officer/start/${id}`);
      toast.success('Status updated to in progress!');
      fetchComplaints();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleComplete = async (id) => {
    try {
      const data = new FormData();
      data.append('notes', notes);
      if (image) data.append('image', image);

      await API.put(`/officer/complete/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Work submitted for admin verification!');
      setCompleting(null);
      setNotes('');
      setImage(null);
      setPreview(null);
      fetchComplaints();
    } catch (err) {
      toast.error('Failed to submit completion');
    }
  };

  const assigned = complaints.filter(c => c.status === 'assigned').length;
  const inProgress = complaints.filter(c => c.status === 'progress').length;
  const pending = complaints.filter(c => c.status === 'pending_verification').length;

  return (
    <Page>
      <Navbar />
      <Container>
        <Title>Officer Dashboard</Title>
        <SubTitle>Your assigned complaints and tasks</SubTitle>

        <StatsRow>
          <StatCard>
            <StatNum>{complaints.length}</StatNum>
            <StatLabel>Total assigned</StatLabel>
          </StatCard>
          <StatCard>
            <StatNum color='#8B5CF6'>{assigned}</StatNum>
            <StatLabel>Assigned</StatLabel>
          </StatCard>
          <StatCard>
            <StatNum color='#3B82F6'>{inProgress}</StatNum>
            <StatLabel>In progress</StatLabel>
          </StatCard>
          <StatCard>
            <StatNum color='#F59E0B'>{pending}</StatNum>
            <StatLabel>Pending verification</StatLabel>
          </StatCard>
        </StatsRow>

        <SectionTitle>My tasks</SectionTitle>

        {loading ? (
          <EmptyState>Loading...</EmptyState>
        ) : complaints.length === 0 ? (
          <EmptyState>No complaints assigned yet!</EmptyState>
        ) : (
          <Grid>
            {complaints.map((c) => (
              <Card key={c.id}>
                <CardTop>
                  <CardCategory>{c.category}</CardCategory>
                  <CardStatus color={getStatusColor(c.status)}>{c.status}</CardStatus>
                </CardTop>
                <CardTitle>{c.title}</CardTitle>
                <CardLocation>📍 {c.location}</CardLocation>
                <CardDate>{new Date(c.created_at).toLocaleDateString()}</CardDate>

                {c.status === 'assigned' && (
                  <ActionBtn onClick={() => handleStart(c.id)}>
                    Start working
                  </ActionBtn>
                )}

                {c.status === 'progress' && completing !== c.id && (
                  <ActionBtn green onClick={() => setCompleting(c.id)}>
                    Mark as completed
                  </ActionBtn>
                )}

                {completing === c.id && (
                  <CompleteForm>
                    <CompleteLabel>Resolution notes</CompleteLabel>
                    <CompleteTextarea
                      placeholder='Describe what was done...'
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                    />
                    <CompleteLabel>Upload completion photo</CompleteLabel>
                    <FileLabel>
                      {preview ? 'Change photo' : 'Click to upload'}
                      <FileInput
                        type='file'
                        accept='image/*'
                        onChange={(e) => {
                          setImage(e.target.files[0]);
                          setPreview(URL.createObjectURL(e.target.files[0]));
                        }}
                      />
                    </FileLabel>
                    {preview && <FilePreview src={preview} alt='preview' />}
                    <SubmitBtn onClick={() => handleComplete(c.id)}>
                      Submit for verification
                    </SubmitBtn>
                  </CompleteForm>
                )}
              </Card>
            ))}
          </Grid>
        )}
      </Container>
    </Page>
  );
};

export default OfficerDashboard;