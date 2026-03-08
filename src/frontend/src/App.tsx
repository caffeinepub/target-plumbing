import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { useMetaTags } from "./hooks/useMetaTags";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { ServicesPage } from "./pages/ServicesPage";

// ===== ROOT LAYOUT =====
function RootLayout() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

// ===== PAGE WRAPPERS WITH SEO =====
function HomePageWrapper() {
  useMetaTags({
    title: "Target Plumbing | Trusted Plumbers in Houston, TX",
    description:
      "Target Plumbing offers professional residential and commercial plumbing services in Houston, TX. Water heater replacement, sewer line, drain cleaning, and more. Call +1 713-291-0495.",
    ogImage: "/assets/generated/hero-plumber.dim_1600x900.jpg",
  });
  return <HomePage />;
}

function ServicesPageWrapper() {
  useMetaTags({
    title: "Plumbing Services Houston TX | Target Plumbing",
    description:
      "Explore our full range of plumbing services in Houston: water heater replacement, sewer line repair, drain cleaning, water line services, residential and commercial plumbing.",
    ogImage: "/assets/generated/service-water-heater.dim_800x600.jpg",
  });
  return <ServicesPage />;
}

function AboutPageWrapper() {
  useMetaTags({
    title: "About Us | Target Plumbing Houston TX",
    description:
      "Learn about Target Plumbing, Houston's trusted plumbing company. Licensed, insured, and committed to quality workmanship, honest pricing, and 5-star service.",
  });
  return <AboutPage />;
}

function ReviewsPageWrapper() {
  useMetaTags({
    title: "Customer Reviews | Target Plumbing Houston — 5.0 Stars",
    description:
      "Read verified customer reviews for Target Plumbing in Houston, TX. Rated 5.0 stars on Google. Trusted by hundreds of Houston homeowners and businesses.",
  });
  return <ReviewsPage />;
}

function ContactPageWrapper() {
  useMetaTags({
    title: "Contact Target Plumbing | Houston Plumber — +1 713-291-0495",
    description:
      "Contact Target Plumbing for plumbing services in Houston, TX. Call +1 713-291-0495 or fill out our online form. Emergency service available 24/7.",
  });
  return <ContactPage />;
}

// ===== ROUTES =====
const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePageWrapper,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPageWrapper,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPageWrapper,
});

const reviewsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reviews",
  component: ReviewsPageWrapper,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPageWrapper,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  servicesRoute,
  aboutRoute,
  reviewsRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
