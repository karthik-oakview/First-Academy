import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Home from '@/pages/Home';
import MissionControl from '@/pages/MissionControl';
import MissionPlayer from '@/pages/MissionPlayer';
import ProgrammingAcademy from '@/pages/ProgrammingAcademy';
import ProgrammingPractice from '@/pages/ProgrammingPractice';
import MechanicalAcademy  from '@/pages/MechanicalAcademy';
import ElectricalAcademy  from '@/pages/ElectricalAcademy';
import RookieAcademy      from '@/pages/RookieAcademy';
import KnowYourFTCRobot   from '@/pages/KnowYourFTCRobot';
import CadAcademy         from '@/pages/CadAcademy';
import About              from '@/pages/About';
import Contact            from '@/pages/Contact';
import Feedback           from '@/pages/Feedback';
import ThankYou           from '@/pages/ThankYou';
import Resources          from '@/pages/Resources';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { ProgressProvider } from '@/context/ProgressContext';

const queryClient = new QueryClient();

const indexablePaths = new Set([
  '/', '/mission-control', '/rookie-academy', '/know-your-ftc-robot',
  '/programming-academy', '/programming-practice', '/mechanical-academy',
  '/electrical-academy', '/cad-academy', '/about', '/resources', '/contact', '/feedback',
]);

function CanonicalUrl() {
  const [path] = useLocation();

  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!indexablePaths.has(path)) {
      link?.remove();
      return;
    }
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = `https://firstacademyk.netlify.app${path}`;
  }, [path]);

  return null;
}

function Router() {
  return (
    <>
      <CanonicalUrl />
      <Switch>
      <Route path="/" component={Home} />
      <Route path="/mission-control" component={MissionControl} />
      <Route path="/mission-player" component={MissionPlayer} />
      <Route path="/programming-academy" component={ProgrammingAcademy} />
      <Route path="/programming-practice" component={ProgrammingPractice} />
      <Route path="/mechanical-academy"  component={MechanicalAcademy} />
      <Route path="/electrical-academy"  component={ElectricalAcademy} />
      <Route path="/rookie-academy"      component={RookieAcademy} />
      <Route path="/know-your-ftc-robot" component={KnowYourFTCRobot} />
      <Route path="/cad-academy"         component={CadAcademy} />
      <Route path="/about"               component={About} />
      <Route path="/contact"             component={Contact} />
      <Route path="/feedback"            component={Feedback} />
      <Route path="/thank-you"           component={ThankYou} />
      <Route path="/resources"           component={Resources} />
      <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProgressProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </ProgressProvider>
    </QueryClientProvider>
  );
}

export default App;
