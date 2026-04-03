import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import DashboardPage from "./pages/Dashboard";
import MCQPage       from "./pages/MCQ";
import TopicsPage    from "./pages/Topics";
import ProgressPage  from "./pages/Progress";
import ShortcutsPage from "./pages/Shortcuts";
import SchedulePage  from "./pages/Schedule";
import MockPage      from "./pages/Mock";
import PYQPPage      from "./pages/PYQP";
import CirclesPage   from "./pages/Circles";
import UpdatesPage   from "./pages/Updates";
import LoginPage     from "./pages/Login";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/"          component={DashboardPage} />
      <Route path="/mcq"       component={MCQPage} />
      <Route path="/topics"    component={TopicsPage} />
      <Route path="/progress"  component={ProgressPage} />
      <Route path="/shortcuts" component={ShortcutsPage} />
      <Route path="/schedule"  component={SchedulePage} />
      <Route path="/syllabus"  component={SchedulePage} />
      <Route path="/mock"      component={MockPage} />
      <Route path="/pyqp"      component={PYQPPage} />
      <Route path="/circles"   component={CirclesPage} />
      <Route path="/updates"   component={UpdatesPage} />
      <Route path="/login"     component={LoginPage} />
      <Route>
        <div className="min-h-screen flex items-center justify-center" style={{ background: "#08080C" }}>
          <div className="text-center">
            <p className="text-[48px] mb-4">404</p>
            <p className="text-slate-400">Page not found</p>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
