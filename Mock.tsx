import { useState } from "react";
import { useQuizStore } from "../store/quiz-store";
import { AppShell }     from "../components/layout/AppShell";
import { QuizEngine }   from "../components/mcq/QuizEngine";
import { ResultScreen } from "../components/mcq/ResultScreen";
import { TOPICS, MOCK_QUESTIONS } from "../types";
import { shuffle } from "../utils";

type MockType = "full" | "mini" | "topic";

export default function MockPage() {
  const phase    = useQuizStore((s) => s.phase);
  const initQuiz = useQuizStore((s) => s.initQuiz);
  const [loading, setLoading] = useState<MockType | null>(null);

  function startMock(type: MockType, topicId?: string) {
    setLoading(type);
    const topic = topicId ?? TOPICS[0].id;
    const limit   = type === "full" ? MOCK_QUESTIONS.length : type === "mini" ? 10 : 15;
    const timeSec = type === "full" ? 120 * 60 : type === "mini" ? 30 * 60 : 60 * 60;

    const qs = shuffle(MOCK_QUESTIONS).slice(0, Math.min(limit, MOCK_QUESTIONS.length)).map((q) => ({
      ...q, selectedAnswer: null as null, answerState: "unanswered" as const,
    }));

    const topicMeta = TOPICS.find((t) => t.id === topic);
    setTimeout(() => {
      initQuiz(
        { topicId: topic, topicName: `Mock Test — ${type === "mini" ? "Mini" : type === "full" ? "Full" : topicMeta?.name ?? "All Topics"}`, topicIcon: "📝", total: qs.length, timeLimitSec: timeSec },
        qs
      );
      setLoading(null);
    }, 400);
  }

  if (phase === "active") return <AppShell pageTitle="Mock Test"><QuizEngine /></AppShell>;
  if (phase === "result") return <AppShell pageTitle="Result"><ResultScreen /></AppShell>;

  return (
    <AppShell pageTitle="Mock Tests">
      <div className="mb-7">
        <h1 className="page-title mb-1">Mock <span>Terminal</span></h1>
        <p className="text-[12px] text-slate-500">
          Simulated exam conditions · Timer · Full scoring · Weak area update after submission
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        {[
          { type: "full" as MockType, icon: "📝", title: "Full Mock Test",  desc: `${MOCK_QUESTIONS.length} Questions · 2 Hours · All topics`, color: "#00fbfb" },
          { type: "mini" as MockType, icon: "⚡", title: "Mini Mock",       desc: "10 Questions · 30 Minutes · Quick review", color: "#ffabf3" },
          { type: "topic" as MockType, icon: "🎯", title: "Topic Test",     desc: "15 Questions · 60 Minutes · Mixed topics", color: "#b9f600" },
        ].map((m) => (
          <div
            key={m.type}
            className="recessed-panel rounded-2xl p-7 text-center cursor-pointer hover:-translate-y-1 transition-all duration-200"
            onClick={() => startMock(m.type)}
          >
            <div className="text-[40px] mb-3">{m.icon}</div>
            <h3 className="text-[14px] font-semibold text-slate-100 mb-2">{m.title}</h3>
            <p className="text-[11px] text-slate-500 mb-5">{m.desc}</p>
            {loading === m.type ? (
              <div className="flex justify-center">
                <div className="w-6 h-6 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: m.color, borderTopColor: "transparent" }} />
              </div>
            ) : (
              <button
                className="btn-primary w-full justify-center"
                style={{ color: m.color, borderColor: `${m.color}40`, background: `${m.color}15` }}
              >
                Start Now →
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <p className="section-label mb-3">Exam Pattern</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: "❓", label: "Questions",   value: "100 MCQs"  },
            { icon: "⏱️", label: "Duration",     value: "2 Hours"   },
            { icon: "📊", label: "Marking",      value: "+1 / -0"   },
            { icon: "📈", label: "Pass Mark",    value: "≥ 40%"     },
          ].map((s) => (
            <div key={s.label} className="text-center p-4 rounded-xl" style={{ background: "rgba(27,27,32,0.6)" }}>
              <div className="text-[24px] mb-2">{s.icon}</div>
              <p className="text-[14px] font-semibold text-[#00fbfb]">{s.value}</p>
              <p className="section-label mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
