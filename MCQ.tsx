import { useQuizStore } from "../store/quiz-store";
import { AppShell }     from "../components/layout/AppShell";
import { TopicSelector } from "../components/mcq/TopicSelector";
import { QuizEngine }    from "../components/mcq/QuizEngine";
import { ResultScreen }  from "../components/mcq/ResultScreen";

export default function MCQPage() {
  const phase = useQuizStore((s) => s.phase);

  return (
    <AppShell pageTitle={phase === "active" ? "Quiz Session" : "Practice MCQs"}>
      {phase === "idle"   && <IdleView />}
      {phase === "active" && <QuizEngine />}
      {phase === "result" && <ResultScreen />}
    </AppShell>
  );
}

function IdleView() {
  return (
    <div>
      <div className="mb-7">
        <h1 className="page-title mb-1">
          Practice <span>MCQs</span>
        </h1>
        <p className="text-[12px] text-slate-500">
          Select a topic and start your practice session · 25-min timer · Explanations after each answer
        </p>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <span className="src-badge-po">📖 PO Guide Part I — sourced questions</span>
        <span className="src-badge-mv">📋 Postal Manual Vol V — sourced questions</span>
        <span
          className="text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider"
          style={{ color: "#b9f600", border: "0.5px solid rgba(185,246,0,0.3)", background: "rgba(185,246,0,0.08)" }}
        >
          🎯 All topics · 200+ MCQs each
        </span>
      </div>

      <TopicSelector />
    </div>
  );
}
