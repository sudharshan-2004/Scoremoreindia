import { Link } from "wouter";
import type { PostUpdate } from "../../types";
import { relativeTime } from "../../utils";

interface AspHubProps { updates: PostUpdate[] }

const TAG_COLORS: Record<string, string> = {
  exam:      "#00fbfb",
  important: "#f43f5e",
  circular:  "#b9f600",
  scheme:    "#ffabf3",
};

export function AspirantHub({ updates }: AspHubProps) {
  return (
    <div className="recessed-panel rounded-2xl overflow-hidden h-full">
      <div
        className="px-5 py-4 flex justify-between items-center"
        style={{ background: "rgba(42,41,46,0.5)", borderBottom: "0.5px solid rgba(255,255,255,0.05)" }}
      >
        <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#00fbfb]">
          Aspirant Hub
        </p>
        <Link href="/updates" className="text-[10px] text-slate-500 hover:text-[#00fbfb] transition-colors">
          ↺ All Updates
        </Link>
      </div>

      <div>
        {updates.length === 0 && (
          <p className="text-[11px] text-slate-500 text-center py-8">No updates yet</p>
        )}
        {updates.map((u) => (
          <div
            key={u.id}
            className="flex gap-3 px-5 py-4 cursor-pointer"
            style={{ borderBottom: "0.5px solid rgba(255,255,255,0.04)" }}
          >
            <div
              className="w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center text-lg"
              style={{ background: "rgba(42,41,46,1)", border: "0.5px solid rgba(255,255,255,0.08)" }}
            >
              {u.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-medium text-slate-200 leading-snug line-clamp-2">{u.title}</p>
              <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{u.description}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span
                  className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full"
                  style={{
                    color: TAG_COLORS[u.tag] ?? "#94a3b8",
                    background: `${TAG_COLORS[u.tag] ?? "#94a3b8"}20`,
                    border: `0.5px solid ${TAG_COLORS[u.tag] ?? "#94a3b8"}40`,
                  }}
                >
                  {u.tag}
                </span>
                <span className="text-[9px] text-slate-600 font-mono">{relativeTime(u.createdAt)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
