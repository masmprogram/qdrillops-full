import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Login from './pages/Login';
import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';
import Drilling from './pages/Drilling';
import Logging from './pages/Logging';
import WellControl from './pages/WellControl';
import System from './pages/System';

// Protected route component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('Global_Token');
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="drilling/*" element={<Drilling />} />
            <Route path="logging/*" element={<Logging />} />
            <Route path="well-control/*" element={<WellControl />} />
            <Route path="system" element={<System />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;