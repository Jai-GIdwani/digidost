import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ChecklistPage from './pages/ChecklistPage';
import DashboardPage from './pages/DashboardPage';
import ForFamiliesPage from './pages/ForFamiliesPage';
import HomePage from './pages/HomePage';
import PosterPage from './pages/PosterPage';
import RoleplayPage from './pages/RoleplayPage';
import ScamsDecoderPage from './pages/ScamsDecoderPage';
import WorkshopsPage from './pages/WorkshopsPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-canvas text-navy">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/scams-decoder" element={<ScamsDecoderPage />} />
            <Route path="/roleplay" element={<RoleplayPage />} />
            <Route path="/checklist" element={<ChecklistPage />} />
            <Route path="/for-families" element={<ForFamiliesPage />} />
            <Route path="/workshops" element={<WorkshopsPage />} />
            <Route path="/poster" element={<PosterPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
