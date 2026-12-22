import { type ReactNode } from 'react';
import { AuthProvider, useAuth } from '@/lib/auth';
import { RouterProvider, useRouter, Link } from '@/lib/router';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Loader2 } from 'lucide-react';

import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ObjectivesPage } from '@/pages/ObjectivesPage';
import { JourneyPage } from '@/pages/JourneyPage';
import { LabPage } from '@/pages/LabPage';
import { TechnologiesPage } from '@/pages/TechnologiesPage';
import { AchievementsPage } from '@/pages/AchievementsPage';
import { DocumentationPage } from '@/pages/DocumentationPage';
import { TeamPage } from '@/pages/TeamPage';
import { ContactPage } from '@/pages/ContactPage';

import { AdminLogin } from '@/pages/admin/AdminLogin';
import { AdminShell } from '@/pages/admin/AdminShell';
import { AdminOverview } from '@/pages/admin/AdminOverview';
import { AdminSettings } from '@/pages/admin/AdminSettings';
import { AdminMedia } from '@/pages/admin/AdminMedia';
import { AdminMessages } from '@/pages/admin/AdminMessages';
import {
  AdminObjectives, AdminMilestones, AdminTechnologies, AdminLabFeatures,
  AdminAchievements, AdminDocuments, AdminTeam, AdminResearch,
} from '@/pages/admin/AdminSections';

function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-midnight-950">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function ProtectedAdmin({ active, children }: { active: string; children: ReactNode }) {
  const { session, loading } = useAuth();
  const { navigate } = useRouter();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-midnight-950">
        <Loader2 size={32} className="text-cyber-violet animate-spin" />
      </div>
    );
  }

  if (!session) {
    navigate('/admin/login');
    return null;
  }

  return <AdminShell active={active}>{children}</AdminShell>;
}

function NotFound() {
  return (
    <PublicLayout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display font-bold text-7xl text-gradient mb-4">404</h1>
        <p className="text-slate-400 mb-6">This page doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    </PublicLayout>
  );
}

function Routes() {
  const { path } = useRouter();
  const { session, loading } = useAuth();

  // Admin routes
  if (path === '/admin/login') {
    if (loading) return <div className="min-h-screen flex items-center justify-center bg-midnight-950"><Loader2 size={32} className="text-cyber-violet animate-spin" /></div>;
    if (session) { window.history.replaceState({}, '', '/admin'); return <ProtectedAdmin active="overview"><AdminOverview /></ProtectedAdmin>; }
    return <AdminLogin />;
  }

  if (path === '/admin' || path === '/admin/') {
    return <ProtectedAdmin active="overview"><AdminOverview /></ProtectedAdmin>;
  }

  const adminMatch = (key: string) => path === `/admin/${key}` || path === `/admin/${key}/`;

  if (adminMatch('settings')) return <ProtectedAdmin active="settings"><AdminSettings /></ProtectedAdmin>;
  if (adminMatch('objectives')) return <ProtectedAdmin active="objectives"><AdminObjectives /></ProtectedAdmin>;
  if (adminMatch('milestones')) return <ProtectedAdmin active="milestones"><AdminMilestones /></ProtectedAdmin>;
  if (adminMatch('technologies')) return <ProtectedAdmin active="technologies"><AdminTechnologies /></ProtectedAdmin>;
  if (adminMatch('lab')) return <ProtectedAdmin active="lab"><AdminLabFeatures /></ProtectedAdmin>;
  if (adminMatch('achievements')) return <ProtectedAdmin active="achievements"><AdminAchievements /></ProtectedAdmin>;
  if (adminMatch('documents')) return <ProtectedAdmin active="documents"><AdminDocuments /></ProtectedAdmin>;
  if (adminMatch('team')) return <ProtectedAdmin active="team"><AdminTeam /></ProtectedAdmin>;
  if (adminMatch('research')) return <ProtectedAdmin active="research"><AdminResearch /></ProtectedAdmin>;
  if (adminMatch('media')) return <ProtectedAdmin active="media"><AdminMedia /></ProtectedAdmin>;
  if (adminMatch('messages')) return <ProtectedAdmin active="messages"><AdminMessages /></ProtectedAdmin>;

  if (path.startsWith('/admin')) return <ProtectedAdmin active="overview"><AdminOverview /></ProtectedAdmin>;

  // Public routes
  switch (path) {
    case '/': return <PublicLayout><HomePage /></PublicLayout>;
    case '/about': return <PublicLayout><AboutPage /></PublicLayout>;
    case '/objectives': return <PublicLayout><ObjectivesPage /></PublicLayout>;
    case '/journey': return <PublicLayout><JourneyPage /></PublicLayout>;
    case '/lab': return <PublicLayout><LabPage /></PublicLayout>;
    case '/technologies': return <PublicLayout><TechnologiesPage /></PublicLayout>;
    case '/achievements': return <PublicLayout><AchievementsPage /></PublicLayout>;
    case '/documentation': return <PublicLayout><DocumentationPage /></PublicLayout>;
    case '/team': return <PublicLayout><TeamPage /></PublicLayout>;
    case '/contact': return <PublicLayout><ContactPage /></PublicLayout>;
    default: return <NotFound />;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider>
        <Routes />
      </RouterProvider>
    </AuthProvider>
  );
}
