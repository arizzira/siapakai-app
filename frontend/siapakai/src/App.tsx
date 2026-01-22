import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import EditorPage from './pages/EditorPage';
import ViewerPage from './pages/ViewerPage';
import LandingPage from './pages/LandingPage';
import TemplatesPage from './pages/TemplatesPage';
import LearnPage from './pages/LearnPage'; // <--- 1. Import Halaman Baru
import AdminTemplateTester from './pages/admin/AdminTemplateTester';

// Fungsi Helper: Cek Token
const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  return !!token; 
};

// Komponen Wrapper: Proteksi Halaman
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/auth" replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- PUBLIC ROUTES (Bisa diakses siapa saja) --- */}
        
        {/* Halaman Depan */}
        <Route path="/" element={<LandingPage />} />

        {/* Halaman SiapBelajar (Baru) */}
        <Route path="/learn" element={<LearnPage />} />

        {/* Login & Register */}
        <Route path="/auth" element={<AuthPage />} />

        {/* Halaman Web Hasil Jadi (Preview) */}
        <Route path="/v/:subdomain" element={<ViewerPage />} />
        <Route path="/admin/template-tester" element={<AdminTemplateTester />} />

        {/* --- PROTECTED ROUTES (Wajib Login) --- */}
        
        {/* 1. Halaman Pilihan Template */}
        <Route 
          path="/templates" 
          element={
            <ProtectedRoute>
              <TemplatesPage />
            </ProtectedRoute>
          } 
        />

        {/* 2. Dashboard User */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        {/* 3. Editor (Buat Project Baru) */}
        <Route 
          path="/editor" 
          element={
            <ProtectedRoute>
              <EditorPage />
            </ProtectedRoute>
          } 
        />

        {/* 4. Editor (Edit Project Lama via ID) */}
        <Route 
          path="/editor/:id" 
          element={
            <ProtectedRoute>
              <EditorPage />
            </ProtectedRoute>
          } 
        />

        {/* --- FALLBACK --- */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;