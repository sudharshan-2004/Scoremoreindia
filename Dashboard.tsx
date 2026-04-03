import { useMemo } from "react";
import { Link } from "wouter";
import { AppShell }      from "../components/layout/AppShell";
import { StreakRing }    from "../components/dashboard/StreakRing";
import { WeakAreaRadar } from "../components/dashboard/WeakAreaRadar";
import { StudyTimeline } from "../components/dashboard/StudyTimeline";
import { AspirantHub }   from "../components/dashboard/AspirantHub";
import { StatCard }      from "../components/dashboard/StatCard";
import type { WeakArea, AttemptRecord, PostUpdate } from "../types";

const MOCK_WEAK_AREAS: WeakArea[] = [
  { topic: "arithmetic",    accuracy: 42, level: "WEAK",     attempts: 8  },
  { topic: "postal-manual", accuracy: 58, level: "MODERATE", attempts: 12 },
  { topic: "hindi",         accuracy: 35, level: "WEAK",     attempts: 5  },
  { topic: "pli-rpli",      accuracy: 71, level: "MODERATE", attempts: 9  },
  { topic: "reasoning",     accuracy: 64, level: "MODERATE", attempts: 7  },
  { topic: "po-guide",      accuracy: 55, level: "WEAK",     attempts: 6  },
];

const MOCK_UPDATES: PostUpdate[] = [
  { id: "1", title: "GDS to MTS Departmental Exam 2024 notification released", description: "Tentative exam date: March 2024. Syllabus unchanged from previous year.", icon: "📢", tag: "exam",      isActive: true, createdAt: new Date(Date.now() - 1000*60*60*2) },
  { id: "2", title: "New PLI premium structure effective January 2024",         description: "Revised premium chart for Suraksha and Sumangal plans.", icon: "💼", tag: "circular",  isActive: true, createdAt: new Date(Date.now() - 1000*60*60*8) },
  { id: "3", title: "IPPB new feature: DOP to IPPB real-time transfer enabled", description: "India Post Payments Bank now supports instant transfer from DOP accounts.", icon: "🏦", tag: "scheme",   isActive: true, createdAt: new Date(Date.now() - 1000*60*60*24) },
  { id: "4", title: "Postal Manual Vol V Chapter I — Rule 24 clarification",    description: "DoP has issued circular clarifying bundle preparation norms.", icon: "📬", tag: "important", isActive: true, createdAt: new Date(Date.now() - 1000*60*60*36) },
];

function getAttempts(): AttemptRecord[] {
  try {
    return JSON.parse(localStorage.getItem("sm-attempts") ?? "[]").map((a: AttemptRecord) => ({
      ...a,
      createdAt: new Date(a.createdAt),
    }));
  } catch {
    return [];
  }
}

export default function DashboardPage() {
  const attempts = useMemo(getAttempts, []);
  const totalAttempts = attempts.length;
  const avgAccuracy = totalAttempts > 0
    ? Math.round(attempts.reduce((a, b) => a + b.percentage, 0) / totalAttempts)
    : 0;
  const currentStreak = 4;
  const last7 = Array.from({ length: 7 }, (_, i) => ({ studied: i < currentStreak }));

  return (
    <AppShell pageTitle="Dashboard">
      <div className="mb-7">
        <h1 className="page-title mb-1">
          Welcome back, <span>Aspirant</span>
        </h1>
        <p className="text-[12px] text-slate-500">
          GDS → MTS Departmental Exam Prep · {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
        </p>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <span className="src-badge-po">📖 PO Guide Part I</span>
        <span className="src-badge-mv">📋 Postal Manual Vol V</span>
        <span
          className="text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider"
          style={{ color: "#b9f600", border: "0.5px solid rgba(185,246,0,0.3)", background: "rgba(185,246,0,0.08)" }}
        >
          🎯 12 Topics · 2000+ MCQs
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon="🔥" label="Day Streak" value={currentStreak} sub="+1 from yesterday" color="#00fbfb" />
        <StatCard icon="📊" label="Avg Accuracy" value={`${avgAccuracy}%`} color="#22c55e" />
        <StatCard icon="🎯" label="Quizzes Done" value={totalAttempts} color="#ffabf3" />
        <StatCard icon="📚" label="Topics Left" value="8" sub="4 of 12 started" color="#fbbf24" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <StreakRing days={currentStreak} last7={last7} />
        <WeakAreaRadar weakAreas={MOCK_WEAK_AREAS} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="lg:col-span-2">
          <StudyTimeline />
        </div>
        <AspirantHub updates={MOCK_UPDATES} />
      </div>

      <div
        className="glass-panel rounded-2xl p-6"
        style={{ border: "0.5px solid rgba(0,251,251,0.15)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <p className="text-[15px] font-light text-slate-200">Quick Access</p>
          <span className="section-label">All modules</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { href: "/mcq",      icon: "🎯", label: "Practice MCQs",  color: "#00fbfb" },
            { href: "/mock",     icon: "📝", label: "Mock Test",       color: "#ffabf3" },
            { href: "/topics",   icon: "📚", label: "All Topics",      color: "#b9f600" },
            { href: "/shortcuts",icon: "⚡", label: "Shortcuts",       color: "#fbbf24" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer transition-all duration-200 hover:-translate-y-1 text-center"
              style={{ background: "rgba(27,27,32,0.6)", border: "0.5px solid rgba(255,255,255,0.07)" }}
            >
              <span className="text-[24px]">{item.icon}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: item.color }}>
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
