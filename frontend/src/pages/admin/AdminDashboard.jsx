import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../api/axios';
import Navbar from '../../components/Navbar';
import {
  Page,
  Container,
  TopRow,
  Title,
  SubTitle,
  StatsRow,
  StatCard,
  StatNum,
  StatLabel,
  SectionTitle,
  TableWrapper,
  Table,
  Th,
  Td,
  StatusBadge,
  ActionBtn,
  EmptyState,
} from './AdminDashboardStyles';

const getStatusColor = (status) => {
  if (status === 'submitted') return '#F59E0B';
  if (status === 'assigned') return '#8B5CF6';
  if (status === 'progress') return '#3B82F6';
  if (status === 'completed') return '#10B981';
  if (status === 'pending_verification') return '#F59E0B';
  return '#6B7280';
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await API.get('/complaints/all');
      setComplaints(res.data);
    } catch (err) {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  const submitted = complaints.filter(c => c.status === 'submitted').length;
  const inProgress = complaints.filter(c => c.status === 'progress').length;
  const completed = complaints.filter(c => c.status === 'completed').length;
  const pending = complaints.filter(c => c.status === 'pending_verification').length;

  return (
    <Page>
      <Navbar />
      <Container>
        <TopRow>
          <div>
            <Title>Admin Dashboard</Title>
            <SubTitle>Manage and assign all civic complaints</SubTitle>
          </div>
        </TopRow>

        <StatsRow>
          <StatCard>
            <StatNum>{complaints.length}</StatNum>
            <StatLabel>Total complaints</StatLabel>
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
            <StatNum color='#F59E0B'>{pending}</StatNum>
            <StatLabel>Pending verification</StatLabel>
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
          <EmptyState>No complaints found.</EmptyState>
        ) : (
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <Th>#</Th>
                  <Th>Title</Th>
                  <Th>Category</Th>
                  <Th>Location</Th>
                  <Th>User</Th>
                  <Th>Status</Th>
                  <Th>Date</Th>
                  <Th>Action</Th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c.id}>
                    <Td>{c.id}</Td>
                    <Td>{c.title}</Td>
                    <Td>{c.category}</Td>
                    <Td>{c.location}</Td>
                    <Td>{c.is_anonymous ? 'Anonymous' : c.user_name}</Td>
                    <Td>
                      <StatusBadge color={getStatusColor(c.status)}>
                        {c.status}
                      </StatusBadge>
                    </Td>
                    <Td>{new Date(c.created_at).toLocaleDateString()}</Td>
                    <Td>
                      <ActionBtn onClick={() => navigate(`/admin/complaint/${c.id}`)}>
                        View
                      </ActionBtn>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </TableWrapper>
        )}
      </Container>
    </Page>
  );
};

export default AdminDashboard;