import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import { QuoteProvider } from './context/QuoteContext';
import { HomePage } from './pages/HomePage';
import {
  HelloWorldPage,
  SamplePage,
  UncategorizedCategoryPage,
} from './pages/LegacyPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';

export function App() {
  return (
    <BrowserRouter>
      <QuoteProvider>
        <SiteLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesOverviewPage />} />
            <Route path="/services/" element={<ServicesOverviewPage />} />

            <Route
              path="/fire-safety-equipment"
              element={<ServiceDetailPage serviceId="fire-safety-equipment" />}
            />
            <Route
              path="/fire-safety-equipment/"
              element={<ServiceDetailPage serviceId="fire-safety-equipment" />}
            />

            {/* Preserved original /liasoning/ spelling */}
            <Route
              path="/liasoning"
              element={<ServiceDetailPage serviceId="liasoning" />}
            />
            <Route
              path="/liasoning/"
              element={<ServiceDetailPage serviceId="liasoning" />}
            />
            <Route
              path="/liaisoning/*"
              element={<Navigate to="/liasoning/" replace />}
            />

            <Route
              path="/fire-fighting-system"
              element={<ServiceDetailPage serviceId="fire-fighting-system" />}
            />
            <Route
              path="/fire-fighting-system/"
              element={<ServiceDetailPage serviceId="fire-fighting-system" />}
            />

            <Route
              path="/amc-of-fire-extinguisher"
              element={<ServiceDetailPage serviceId="amc-of-fire-extinguisher" />}
            />
            <Route
              path="/amc-of-fire-extinguisher/"
              element={<ServiceDetailPage serviceId="amc-of-fire-extinguisher" />}
            />

            <Route
              path="/fire-hydrant-system"
              element={<ServiceDetailPage serviceId="fire-hydrant-system" />}
            />
            <Route
              path="/fire-hydrant-system/"
              element={<ServiceDetailPage serviceId="fire-hydrant-system" />}
            />

            <Route
              path="/erection-commissioning-of-fire"
              element={<ServiceDetailPage serviceId="erection-commissioning-of-fire" />}
            />
            <Route
              path="/erection-commissioning-of-fire/"
              element={<ServiceDetailPage serviceId="erection-commissioning-of-fire" />}
            />

            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/" element={<ProjectsPage />} />

            {/* Preserved legacy WordPress inbound links */}
            <Route path="/sample-page" element={<SamplePage />} />
            <Route path="/sample-page/" element={<SamplePage />} />
            <Route path="/2024/12/04/hello-world" element={<HelloWorldPage />} />
            <Route path="/2024/12/04/hello-world/" element={<HelloWorldPage />} />
            <Route path="/category/uncategorized" element={<UncategorizedCategoryPage />} />
            <Route path="/category/uncategorized/" element={<UncategorizedCategoryPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </SiteLayout>
      </QuoteProvider>
    </BrowserRouter>
  );
}

export default App;

