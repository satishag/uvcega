
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Index from './pages/Index';
import About from './pages/About';
import Initiatives from './pages/Initiatives';
import RDLab from './pages/initiatives/RDLab';
import Entrepreneurs from './pages/Entrepreneurs';
import WellKnownAlumni from './pages/WellKnownAlumni';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import Announcements from './pages/admin/Announcements';
import NotableAlumni from './pages/admin/NotableAlumni';
import AdminEntrepreneurs from './pages/admin/Entrepreneurs';
import Events from './pages/admin/Events';
import { AuthProvider } from './contexts/AuthContext';
import Providers from './components/Providers';

// Scrolls to the top of the page on navigation; hash links are handled by the
// target page itself (scroll-to-section).
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Providers>
          <ScrollManager />
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<><Navbar /><Index /><Footer /></>} />
            <Route path="/about" element={<><Navbar /><About /><Footer /></>} />
            <Route path="/initiatives" element={<><Navbar /><Initiatives /><Footer /></>} />
            <Route path="/initiatives/rd-labs" element={<><Navbar /><RDLab /><Footer /></>} />
            <Route path="/entrepreneurs" element={<><Navbar /><Entrepreneurs /><Footer /></>} />
            <Route path="/well-known-alumni" element={<><Navbar /><WellKnownAlumni /><Footer /></>} />
            <Route path="/gallery" element={<><Navbar /><Gallery /><Footer /></>} />
            <Route path="/contact" element={<><Navbar /><Contact /><Footer /></>} />
            
            {/* Admin routes */}
            <Route path="/admin/login" element={<Login />} />
            
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="announcements" element={<Announcements />} />
                <Route path="alumni" element={<NotableAlumni />} />
                <Route path="entrepreneurs" element={<AdminEntrepreneurs />} />
                <Route path="events" element={<Events />} />
              </Route>
            </Route>
            
            {/* 404 route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Providers>
      </AuthProvider>
    </Router>
  );
}

export default App;
