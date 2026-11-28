import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import StudentPage from './pages/StudentPage';
import OrgAdminPage from './pages/OrgAdminPage';
import SuperAdminPage from './pages/SuperAdminPage';
import SandboxPage from './pages/SandboxPage';
import RoiPage from './pages/RoiPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/student-tier" element={<StudentPage />} />
          <Route path="/org-admin-tier" element={<OrgAdminPage />} />
          <Route path="/super-admin-tier" element={<SuperAdminPage />} />
          <Route path="/sandbox" element={<SandboxPage />} />
          <Route path="/roi-benefits" element={<RoiPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
