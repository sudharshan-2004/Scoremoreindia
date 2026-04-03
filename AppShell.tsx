import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar }  from "./Topbar";

interface AppShellProps {
  children:  React.ReactNode;
  pageTitle: string;
}

export function AppShell({ children, pageTitle }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: "#08080C" }}>
      <div
        className="fixed top-[15%] right-[-80px] w-80 h-80 rounded-full pointer-events-none z-0"
        style={{ background: "#00fbfb", filter: "blur(120px)", opacity: 0.08 }}
      />
      <div
        className="fixed bottom-[15%] left-[-80px] w-80 h-80 rounded-full pointer-events-none z-0"
        style={{ background: "#ffabf3", filter: "blur(120px)", opacity: 0.08 }}
      />

      <Topbar title={pageTitle} onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="pt-16 lg:pl-60 relative z-10 min-h-screen">
        <div className="p-4 lg:p-6 max-w-[1400px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
