import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { TopInfoBar } from './components/TopInfoBar';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { ProjectModal } from './components/ProjectModal';
import { HomePage } from './pages/HomePage';
import { PrintingPage } from './pages/PrintingPage';
import { PassportPage } from './pages/PassportPage';
import { HomeServicePrintingPage } from './pages/HomeServicePrintingPage';
import { NinBvnPage } from './pages/NinBvnPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleRequestQuote = (serviceName = '') => {
    const serviceOptionMap = {
      'Home Service Printing': 'Home Service Printing (Mainland, Lagos Delivery)',
      '2-Minute Express Passport Photos': '2-Minute Express Passport Photos (4 or 8 Copies)',
      'Document Finishing & Book Shop': 'Document Finishing, Typesetting & Book Shop',
    };
    const resolvedService = serviceOptionMap[serviceName] || serviceName;
    setSelectedService(null);
    setSelectedProject(null);
    navigate('/contact', {
      state: resolvedService ? { preselectedService: resolvedService } : undefined,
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
          <Route path="/printing" element={<PrintingPage />} />
          <Route path="/passport" element={<PassportPage />} />
          <Route path="/home-service-printing" element={<HomeServicePrintingPage />} />
          <Route path="/nin-bvn" element={<NinBvnPage />} />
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
            'Express Passport & ID Printing': '2-Minute Express Passport Photos',
            'Commercial Printing Press': 'Commercial Printing Press',
            'Doorstep Print Delivery': 'Home Service Printing (Mainland, Lagos Delivery)',
            'Identity Services': 'Licensed NIN & BVN Enrollment',
          };
          handleRequestQuote(scopeMap[scope] || 'Commercial Printing Press');
        }}
      />
    </div>
  );
}
