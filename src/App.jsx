import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { TopInfoBar } from './components/TopInfoBar';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { ProjectModal } from './components/ProjectModal';
import { HomePage } from './pages/HomePage';
import { ComputerServicesPage } from './pages/ComputerServicesPage';
import { NinBvnPage } from './pages/NinBvnPage';
import { PrintingPage } from './pages/PrintingPage';
import { PosFinancePage } from './pages/PosFinancePage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleRequestQuote = (serviceName = '') => {
    setSelectedService(null);
    setSelectedProject(null);
    navigate('/contact', {
      state: serviceName ? { preselectedService: serviceName } : undefined,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <ScrollToTop />
      <TopInfoBar />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onSelectService={setSelectedService}
                onSelectProject={setSelectedProject}
              />
            }
          />
          <Route path="/computer-services" element={<ComputerServicesPage />} />
          <Route path="/nin-bvn" element={<NinBvnPage />} />
          <Route path="/printing-passport" element={<PrintingPage />} />
          <Route path="/pos-finance" element={<PosFinancePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onSelectService={setSelectedService} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestServiceQuote={(serviceTitle) => handleRequestQuote(serviceTitle)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={(scope) => {
          const scopeMap = {
            'Computer Service & Spare Parts': 'Computer Service & Maintenance',
            'Hardware & Computer Training': 'Computer Spare Parts & Training',
            'Printing Press & Digital Desk': 'Commercial Printing Press',
            'Identity & Financial Services': 'Licensed NIN & BVN Enrollment',
          };
          handleRequestQuote(scopeMap[scope] || 'Computer Service & Maintenance');
        }}
      />
    </div>
  );
}
