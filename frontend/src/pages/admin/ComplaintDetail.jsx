import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
  Page,
  Container,
  BackBtn,
  Title,
  Grid,
  Card,
  CardTitle,
  InfoRow,
  InfoLabel,
  InfoValue,
  StatusBadge,
  ComplaintImage,
  OfficerSelect,
  AssignBtn,
  VerifyBtn,
  RejectBtn,
  BtnRow,
  ResolutionCard,
  ResolutionTitle,
  NoteText,
} from './ComplaintDetailStyles';

const getStatusColor = (status) => {
  if (status === 'submitted') return '#F59E0B';
  if (status === 'assigned') return '#8B5CF6';
  if (status === 'progress') return '#3B82F6';
  if (status === 'completed') return '#10B981';
  if (status === 'pending_verification') return '#F59E0B';
  return '#6B7280';
};

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [officers, setOfficers] = useState([]);
  const [selectedOfficer, setSelectedOfficer] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaint();
    fetchOfficers();
  }, []);

  const fetchComplaint = async () => {
    try {
      const res = await API.get(`/complaints/${id}`);
      setComplaint(res.data);
    } catch (err) {
      toast.error('Failed to load complaint');
    } finally {
      setLoading(false);
    }
  };

  const fetchOfficers = async () => {
    try {
      const res = await API.get('/complaints/officers');
      setOfficers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAssign = async () => {
    if (!selectedOfficer) return toast.error('Please select an officer!');
    try {
      await API.post('/complaints/assign', {
        complaint_id: id,
        officer_id: selectedOfficer,
      });
      toast.success('Officer assigned successfully!');
      fetchComplaint();
    } catch (err) {
      toast.error('Failed to assign officer');
    }
  };

  const handleVerify = async () => {
    try {
      await API.put(`/complaints/verify/${id}`);
      toast.success('Complaint verified and completed!');
      fetchComplaint();
    } catch (err) {
      toast.error('Failed to verify complaint');
    }
  };

  const handleReject = async () => {
    try {
      await API.put(`/complaints/status/${id}`, { status: 'progress' });
      toast.success('Sent back to officer for rework!');
      fetchComplaint();
    } catch (err) {
      toast.error('Failed to reject');
    }
  };

  if (loading) return <Page><Navbar /><Container>Loading...</Container></Page>;
  if (!complaint) return <Page><Navbar /><Container>Complaint not found.</Container></Page>;

  return (
    <Page>
      <Navbar />
      <Container>
        <BackBtn onClick={() => navigate('/admin')}>← Back to dashboard</BackBtn>
        <Title>Complaint #{complaint.id}</Title>

        <Grid>
          <Card>
            <CardTitle>Complaint details</CardTitle>
            <InfoRow>
              <InfoLabel>Title</InfoLabel>
              <InfoValue>{complaint.title}</InfoValue>
            </InfoRow>
            <InfoRow>
              <InfoLabel>Category</InfoLabel>
              <InfoValue>{complaint.category}</InfoValue>
            </InfoRow>
            <InfoRow>
              <InfoLabel>Location</InfoLabel>
              <InfoValue>{complaint.location}</InfoValue>
            </InfoRow>
            <InfoRow>
              <InfoLabel>Description</InfoLabel>
              <InfoValue>{complaint.description}</InfoValue>
            </InfoRow>
            <InfoRow>
              <InfoLabel>Reported by</InfoLabel>
              <InfoValue>{complaint.is_anonymous ? 'Anonymous' : complaint.user_name}</InfoValue>
            </InfoRow>
            <InfoRow>
              <InfoLabel>Status</InfoLabel>
              <StatusBadge color={getStatusColor(complaint.status)}>
                {complaint.status}
              </StatusBadge>
            </InfoRow>
            <InfoRow>
              <InfoLabel>Date</InfoLabel>
              <InfoValue>{new Date(complaint.created_at).toLocaleDateString()}</InfoValue>
            </InfoRow>
            {complaint.image_url && (
              <ComplaintImage src={complaint.image_url} alt='complaint' />
            )}
          </Card>

          <div>
            {complaint.status === 'submitted' && (
              <Card>
                <CardTitle>Assign officer</CardTitle>
                <OfficerSelect
                  value={selectedOfficer}
                  onChange={(e) => setSelectedOfficer(e.target.value)}
                >
                  <option value=''>Select an officer</option>
                  {officers.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name} ({o.officer_type})
                    </option>
                  ))}
                </OfficerSelect>
                <AssignBtn onClick={handleAssign}>Assign officer</AssignBtn>
              </Card>
            )}

            {complaint.status === 'pending_verification' && (
              <ResolutionCard>
                <ResolutionTitle>Officer resolution</ResolutionTitle>
                {complaint.completion_image && (
                  <ComplaintImage src={complaint.completion_image} alt='resolution' />
                )}
                <NoteText>{complaint.resolution_notes || 'No notes provided'}</NoteText>
                <BtnRow>
                  <VerifyBtn onClick={handleVerify}>Verify & Complete</VerifyBtn>
                  <RejectBtn onClick={handleReject}>Reject & Rework</RejectBtn>
                </BtnRow>
              </ResolutionCard>
            )}

            {complaint.officer_name && (
              <Card style={{ marginTop: '16px' }}>
                <CardTitle>Assigned officer</CardTitle>
                <InfoRow>
                  <InfoLabel>Name</InfoLabel>
                  <InfoValue>{complaint.officer_name}</InfoValue>
                </InfoRow>
              </Card>
            )}
          </div>
        </Grid>
      </Container>
    </Page>
  );
};

export default ComplaintDetail;