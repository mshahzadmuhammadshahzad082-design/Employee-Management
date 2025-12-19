import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import DepartmentList from './pages/DepartmentList';
import DepartmentForm from './pages/DepartmentForm';
import Attendance from './pages/Attendance';
import Leaves from './pages/Leaves';
import LeaveAdd from './pages/LeaveAdd';
import Settings from './pages/Settings';
import ProtectedRoute from './utils/ProtectedRoute';
import Layout from './components/Layout';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/" element={<ProtectedRoute allowedRoles={['Admin', 'Manager', 'Employee']} />}>
              <Route element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="employees" element={<EmployeeList />} />

                {/* Admin-only Employee CRUD Routes */}
                <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
                  <Route path="employees/add" element={<EmployeeForm />} />
                  <Route path="employees/edit/:id" element={<EmployeeForm />} />
                </Route>

                <Route path="departments" element={<DepartmentList />} />

                {/* Admin-only Department CRUD Routes */}
                <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
                  <Route path="departments/add" element={<DepartmentForm />} />
                  <Route path="departments/edit/:id" element={<DepartmentForm />} />
                </Route>
                <Route path="attendance" element={<Attendance />} />
                <Route path="leaves" element={<Leaves />} />
                <Route path="leaves/add" element={<LeaveAdd />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Route>

            {/* Catch all - Redirect to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
