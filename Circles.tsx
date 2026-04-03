import { Link } from "wouter";
import { AppShell } from "../components/layout/AppShell";

const CIRCLES = [
  { name: "Andhra Pradesh", flag: "🏛️", papers: 8  },
  { name: "Assam",          flag: "🌿", papers: 6  },
  { name: "Bihar",          flag: "🔱", papers: 7  },
  { name: "Chhattisgarh",   flag: "🌾", papers: 5  },
  { name: "Delhi",          flag: "🏛️", papers: 10 },
  { name: "Gujarat",        flag: "🦁", papers: 9  },
  { name: "Haryana",        flag: "🌾", papers: 7  },
  { name: "H.P.",           flag: "⛰️", papers: 5  },
  { name: "J&K",            flag: "❄️", papers: 6  },
  { name: "Jharkhand",      flag: "🌳", papers: 5  },
  { name: "Karnataka",      flag: "🐘", papers: 9  },
  { name: "Kerala",         flag: "🌴", papers: 10 },
  { name: "M.P.",           flag: "🐯", papers: 8  },
  { name: "Maharashtra",    flag: "🌊", papers: 11 },
  { name: "North East",     flag: "🏔️", papers: 6  },
  { name: "Odisha",         flag: "🏛️", papers: 7  },
  { name: "Punjab",         flag: "🌾", papers: 8  },
  { name: "Rajasthan",      flag: "🏜️", papers: 9  },
  { name: "Tamil Nadu",     flag: "🎭", papers: 12 },
  { name: "Telangana",      flag: "🏛️", papers: 7  },
  { name: "U.P.",           flag: "🕌", papers: 11 },
  { name: "Uttarakhand",    flag: "⛰️", papers: 5  },
  { name: "West Bengal",    flag: "🐅", papers: 9  },
];

export default function CirclesPage() {
  return (
    <AppShell pageTitle="Circle QP Bank">
      <div className="mb-7">
        <h1 className="page-title mb-1">Circle <span>QP Bank</span></h1>
        <p className="text-[12px] text-slate-500">
          Question papers from all 23 postal circles of India
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {CIRCLES.map((c) => (
          <div
            key={c.name}
            className="card rounded-2xl p-4 text-center hover:border-[rgba(0,251,251,0.3)] hover:-translate-y-1 hover:bg-[rgba(0,251,251,0.03)] transition-all duration-200 group"
          >
            <div className="text-[28px] mb-2">{c.flag}</div>
            <p className="text-[11px] font-semibold text-slate-300 leading-tight mb-1">{c.name}</p>
            <p className="text-[9px] text-slate-500 font-mono">{c.papers} papers</p>
            <Link href="/mcq" className="mt-3 block text-[9px] font-bold uppercase tracking-wider text-transparent group-hover:text-[rgba(0,251,251,0.7)] transition-colors">
              Practice →
            </Link>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
