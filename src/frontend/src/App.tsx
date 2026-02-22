import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import CreateServiceReportPage from './pages/CreateServiceReportPage';
import ServiceReportListPage from './pages/ServiceReportListPage';
import ServiceReportViewPage from './pages/ServiceReportViewPage';
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import ServicesPage from './pages/ServicesPage';
import AMCServicesPage from './pages/AMCServicesPage';
import FiltersSparePartsPage from './pages/FiltersSparePartsPage';
import AirDryerServicesPage from './pages/AirDryerServicesPage';
import ContactUsPage from './pages/ContactUsPage';
import CorporateLayout from './components/CorporateLayout';
import { Toaster } from '@/components/ui/sonner';

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster />
    </>
  ),
});

// Corporate website routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <CorporateLayout>
      <HomePage />
    </CorporateLayout>
  ),
});

const aboutUsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about-us',
  component: () => (
    <CorporateLayout>
      <AboutUsPage />
    </CorporateLayout>
  ),
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services',
  component: () => (
    <CorporateLayout>
      <ServicesPage />
    </CorporateLayout>
  ),
});

const amcServicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/amc-services',
  component: () => (
    <CorporateLayout>
      <AMCServicesPage />
    </CorporateLayout>
  ),
});

const filtersSparePartsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/filters-spare-parts',
  component: () => (
    <CorporateLayout>
      <FiltersSparePartsPage />
    </CorporateLayout>
  ),
});

const airDryerServicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/air-dryer-services',
  component: () => (
    <CorporateLayout>
      <AirDryerServicesPage />
    </CorporateLayout>
  ),
});

const contactUsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact-us',
  component: () => (
    <CorporateLayout>
      <ContactUsPage />
    </CorporateLayout>
  ),
});

// Service report routes (existing functionality)
const createReportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/service-reports/create',
  component: CreateServiceReportPage,
});

const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/service-reports',
  component: ServiceReportListPage,
});

const reportViewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/service-reports/$id',
  component: ServiceReportViewPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  aboutUsRoute,
  servicesRoute,
  amcServicesRoute,
  filtersSparePartsRoute,
  airDryerServicesRoute,
  contactUsRoute,
  createReportRoute,
  reportsRoute,
  reportViewRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
