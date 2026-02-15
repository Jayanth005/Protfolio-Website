import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Tools } from './components/Tools';
import { ProjectDetails } from './pages/ProjectDetails';
import { PrivacyPolicyJustMyFinance } from './pages/PrivacyPolicyJustMyFinance';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useEffect } from 'react';

// Wrapper to handle hash links since we are using Router now
// Wrapper to handle hash links since we are using Router now
const ScrollToHashElement = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there is a hash, scroll to it
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Simple timeout to allow for rendering if needed, 
        // though usually in this simple app it might be immediate.
        // RequestAnimationFrame is safer.
        requestAnimationFrame(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        });
      }
    } else if (pathname === '/') {
      // If no hash and at root (e.g. clicking logo), scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

const HomePage = () => (
  <MainLayout>
    <Hero />
    <Achievements />
    <Experience />
    <Skills />
    <Tools />
    <Projects />
    <Contact />
  </MainLayout>
);

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToHashElement />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/just-my-finance/privacy-policy" element={<PrivacyPolicyJustMyFinance />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
