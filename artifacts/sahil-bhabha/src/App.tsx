import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout/Layout";
import { LanguageProvider } from "@/contexts/LanguageContext";

// Lazy-loaded pages for code splitting
const Home          = lazy(() => import("@/pages/home"));
const Updates       = lazy(() => import("@/pages/updates"));
const Gallery       = lazy(() => import("@/pages/gallery"));
const Events        = lazy(() => import("@/pages/events"));
const About         = lazy(() => import("@/pages/about"));
const JanSamvad     = lazy(() => import("@/pages/jan-samvad"));
const AdminDashboard = lazy(() => import("@/pages/admin"));
const License       = lazy(() => import("@/pages/license"));
const NotFound      = lazy(() => import("@/pages/not-found"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 min cache — reduces redundant API calls
    },
  },
});

/** Minimal full-page suspense fallback */
function PageLoader() {
  return (
    <div className="page-loader flex-1 flex items-center justify-center py-20">
      <span className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/"            component={Home} />
          <Route path="/SBadmin"     component={AdminDashboard} />
          <Route path="/updates"     component={Updates} />
          <Route path="/gallery"     component={Gallery} />
          <Route path="/events"      component={Events} />
          <Route path="/about"       component={About} />
          <Route path="/jan-samvad"  component={JanSamvad} />
          <Route path="/license"     component={License} />
          <Route                     component={NotFound} />
        </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </LanguageProvider>
  );
}

export default App;
