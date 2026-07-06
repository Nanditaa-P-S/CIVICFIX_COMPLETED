import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
  Page,
  Container,
  TopRow,
  Greeting,
  GreetingSub,
  ReportBtn,
  StatsRow,
  StatCard,
  StatNum,
  StatLabel,
  SectionTitle,
  ComplaintGrid,
  Card,
  CardTop,
  CardCategory,
  CardStatus,
  CardTitle,
  CardLocation,
  CardDate,
  ProgressTrack,
  ProgressStep,
  StepDot,
  StepLabel,
  EmptyState,
} from './UserDashboardStyles';

const statusSteps = ['submitted', 'assigned', 'progress', 'completed'];

const getStatusColor = (status) => {
  if (status === 'submitted') return '#F59E0B';
  if (status === 'assigned') return '#8B5CF6';
  if (status === 'progress') return '#3B82F6';
  if (status === 'completed') return '#10B981';
  if (status === 'pending_verification') return '#F59E0B';
  return '#6B7280';
};

const UserDashboard = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await API.get('/complaints/my');
      setComplaints(res.data);
    } catch {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  const submitted = complaints.filter(c => c.status === 'submitted').length;
  const inProgress = complaints.filter(c => c.status === 'progress').length;
  const completed = complaints.filter(c => c.status === 'completed').length;

  return (
    <Page>
      <Navbar />
      <Container>
        <TopRow>
          <div>
            <Greeting>My Complaints</Greeting>
            <GreetingSub>Track all your reported civic issues here</GreetingSub>
          </div>
          <ReportBtn onClick={() => navigate('/submit')}>+ Report Issue</ReportBtn>
        </TopRow>

        <StatsRow>
          <StatCard>
            <StatNum>{complaints.length}</StatNum>
            <StatLabel>Total reported</StatLabel>
          </StatCard>
          <StatCard>
            <StatNum color='#F59E0B'>{submitted}</StatNum>
            <StatLabel>Submitted</StatLabel>
          </StatCard>
          <StatCard>
            <StatNum color='#3B82F6'>{inProgress}</StatNum>
            <StatLabel>In progress</StatLabel>
          </StatCard>
          <StatCard>
            <StatNum color='#10B981'>{completed}</StatNum>
            <StatLabel>Completed</StatLabel>
          </StatCard>
        </StatsRow>

        <SectionTitle>All complaints</SectionTitle>

        {loading ? (
          <EmptyState>Loading...</EmptyState>
        ) : complaints.length === 0 ? (
          <EmptyState>No complaints yet. Click "Report Issue" to get started!</EmptyState>
        ) : (
          <ComplaintGrid>
            {complaints.map((c) => (
              <Card key={c.id}>
                <CardTop>
                  <CardCategory>{c.category}</CardCategory>
                  <CardStatus color={getStatusColor(c.status)}>{c.status}</CardStatus>
                </CardTop>
                <CardTitle>{c.title}</CardTitle>
                <CardLocation>📍 {c.location}</CardLocation>
                <CardDate>{new Date(c.created_at).toLocaleDateString()}</CardDate>
                <ProgressTrack>
                  {statusSteps.map((step, i) => {
                    const currentIndex = statusSteps.indexOf(c.status);
                    const active = i <= currentIndex;
                    return (
                      <ProgressStep key={step}>
                        <StepDot active={active} />
                        <StepLabel active={active}>{step}</StepLabel>
                      </ProgressStep>
                    );
                  })}
                </ProgressTrack>
              </Card>
            ))}
          </ComplaintGrid>
        )}
      </Container>
    </Page>
  );
};

export default UserDashboard;