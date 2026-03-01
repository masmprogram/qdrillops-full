import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import AppShell from '../components/AppShell';
import Dashboard from '../pages/Dashboard';
import Drilling from '../pages/Drilling';
import Logging from '../pages/Logging';
import WellControl from '../pages/WellControl';
import System from '../pages/System';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 登录页面 */}
        <Route path="/login" element={<Login />} />
        
        {/* 主应用布局 - 所有受保护的路由都嵌套在AppShell中 */}
        <Route path="/" element={<AppShell />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="drilling/*" element={<Drilling />} />
          <Route path="logging/*" element={<Logging />} />
          <Route path="well-control/*" element={<WellControl />} />
          <Route path="system" element={<System />} />
        </Route>
        
        {/* 重定向到登录页面 */}
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;