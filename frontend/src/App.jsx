import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/user/UserDashboard';
import SubmitComplaint from './pages/user/SubmitComplaint';
import AdminDashboard from './pages/admin/AdminDashboard';
import ComplaintDetail from './pages/admin/ComplaintDetail';
import OfficerDashboard from './pages/officer/OfficerDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ToastContainer position='top-right' autoClose={3000} />
        <Routes>
          <Route path='/' element={<Landing />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route
            path='/dashboard'
            element={
              <ProtectedRoute role='user'>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path='/submit'
            element={
              <ProtectedRoute role='user'>
                <SubmitComplaint />
              </ProtectedRoute>
            }
          />
          <Route
            path='/admin'
            element={
              <ProtectedRoute role='admin'>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path='/admin/complaint/:id'
            element={
              <ProtectedRoute role='admin'>
                <ComplaintDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path='/officer'
            element={
              <ProtectedRoute role='officer'>
                <OfficerDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;