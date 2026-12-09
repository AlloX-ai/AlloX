import { FormEvent, ReactNode, useEffect, useState } from "react";
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  Bot,
  ChartLine,
  Check,
  CircleCheck,
  Clock,
  Cpu,
  Gamepad2,
  Landmark,
  Link2,
  Newspaper,
  Plus,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { Heading } from "./TokenLaunchPage";

// ---------- Code preview ----------
const TOK = {
  k: "text-[#c4b5fd]",
  s: "text-[#86efac]",
  f: "text-[#7dd3fc]",
  c: "text-[#71717a]",
  t: "text-[#fca5a5]",
  n: "text-[#fcd34d]",
  cur: "sdk-blink",
};
type Tok = string | [keyof typeof TOK, string];

type CodeTab = "widget" | "react" | "api";
const CODE: Record<CodeTab, { label: string; note: string; lines: Tok[][] }> = {
  widget: {
    label: "Widget",
    note: "No code embed",
    lines: [
      [["c", "<!-- 1. Add the script -->"]],
      [["t", "<script"], " ", ["f", "src"], "=", ["s", '"https://cdn.allox.ai/widget.js"'], ["t", "></script>"]],
      [],
      [["c", "<!-- 2. Drop the widget anywhere -->"]],
      [["t", "<allox-widget"]],
      ["  ", ["f", "partner-id"], "=", ["s", '"YOUR_PARTNER_ID"']],
      ["  ", ["f", "chains"], "=", ["s", '"bnb,base,ethereum"']],
      ["  ", ["f", "theme"], "=", ["s", '"light"']],
      [["t", "></allox-widget>"]],
    ],
  },
  react: {
    label: "React",
    note: "React components",
    lines: [
      [["k", "import"], " { AlloXProvider, PortfolioBuilder } ", ["k", "from"], " ", ["s", "'@allox/react'"]],
      [],
      [["k", "export function"], " ", ["f", "Invest"], "() {"],
      ["  ", ["k", "return"], " ("],
      ["    ", ["t", "<AlloXProvider"], " ", ["f", "partnerId"], "=", ["s", '"YOUR_PARTNER_ID"'], ["t", ">"]],
      ["      ", ["t", "<PortfolioBuilder"]],
      ["        ", ["f", "narratives"], "={[", ["s", "'ai'"], ", ", ["s", "'defi'"], ", ", ["s", "'rwa'"], "]}"],
      ["        ", ["f", "risk"], "=", ["s", '"balanced"']],
      ["      ", ["t", "/>"]],
      ["    ", ["t", "</AlloXProvider>"]],
      ["  )"],
      ["}"],
    ],
  },
  api: {
    label: "API",
    note: "TypeScript API",
    lines: [
      [["k", "import"], " { AlloX } ", ["k", "from"], " ", ["s", "'@allox/sdk'"]],
      [],
      [["k", "const"], " allox = ", ["k", "new"], " ", ["f", "AlloX"], "({ partnerId: ", ["s", "'YOUR_PARTNER_ID'"], " })"],
      [],
      [["k", "const"], " portfolio = ", ["k", "await"], " allox.portfolios.", ["f", "build"], "({"],
      ["  narrative: ", ["s", "'ai'"], ","],
      ["  amount: ", ["n", "100"], ","],
      ["  risk: ", ["s", "'balanced'"], ","],
      ["  chain: ", ["s", "'base'"], ","],
      ["})"],
      [],
      [["k", "await"], " portfolio.", ["f", "execute"], "({ wallet })", ["cur", "▍"]],
    ],
  },
};

function Bars({ segs }: { segs: [string, string][] }) {
  return (
    <span className="flex h-2 rounded-full overflow-hidden gap-0.5">
      {segs.map(([w, c]) => (
        <span key={c} className="sdk-bar" style={{ width: w, background: c }} />
      ))}
    </span>
  );
}
const MIX: [string, string][] = [
  ["34%", "#6366f1"],
  ["26%", "#06b6d4"],
  ["22%", "#f97316"],
  ["18%", "#d946ef"],
];

function Pill({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <span
      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${on ? "bg-gray-900 text-white" : "bg-gray-100"}`}
    >
      {children}
    </span>
  );
}

const POWERED = (
  <span className="text-[10px] font-bold px-[7px] py-0.5 rounded-md bg-gray-100 text-gray-600">
    Powered by AlloX
  </span>
);

// The little card that pops out of the code window, per tab
function CodeResult({ tab }: { tab: CodeTab }) {
  const delay = { widget: "2.1s", react: "2.5s", api: "2.4s" }[tab];
  return (
    <div
      aria-hidden="true"
      className="sdk-res hidden md:flex absolute -left-[30px] -bottom-9 w-[230px] p-3.5 rounded-2xl bg-white border border-gray-200 shadow-[0_20px_44px_rgba(17,24,39,0.2)] flex-col gap-[9px] z-[2]"
      style={{ animationDelay: delay }}
    >
      <span className="text-[10px] font-bold tracking-[0.08em] uppercase text-indigo-500">
        {tab === "api" ? "Response" : "Rendered in your app"}
      </span>
      {tab === "widget" && (
        <>
          <span className="flex items-center justify-between">
            <b className="text-[13px]">AI portfolio</b>
            {POWERED}
          </span>
          <Bars segs={MIX} />
          <span className="flex justify-between text-xs">
            <span className="text-gray-500">4 tokens · Balanced</span>
            <b>$100.00</b>
          </span>
          <span className="h-[34px] rounded-[9px] bg-black text-white flex items-center justify-center text-xs font-bold">
            Buy portfolio
          </span>
        </>
      )}
      {tab === "react" && (
        <>
          <span className="flex gap-1.5 flex-wrap">
            <Pill on>AI</Pill>
            <Pill>DeFi</Pill>
            <Pill>RWA</Pill>
          </span>
          <Bars
            segs={[
              ["40%", "#6366f1"],
              ["32%", "#0d9488"],
              ["28%", "#a16207"],
            ]}
          />
          <span className="flex justify-between text-xs">
            <span className="text-gray-500">Balanced risk</span>
            <b>3 narratives</b>
          </span>
          <span className="h-[34px] rounded-[9px] bg-black text-white flex items-center justify-center text-xs font-bold">
            Build portfolio
          </span>
        </>
      )}
      {tab === "api" && (
        <>
          <span className="flex items-center gap-2">
            <span className="w-[22px] h-[22px] rounded-full bg-[#16a34a] text-[#fff] flex items-center justify-center sdk-glow">
              <Check size={12} strokeWidth={3.2} />
            </span>
            <b className="text-[13px]">Portfolio executed</b>
          </span>
          <span className="flex flex-col gap-1 text-xs">
            {[
              ["Chain", "Base"],
              ["Positions", "4"],
            ].map(([k, v]) => (
              <span key={k} className="flex justify-between">
                <span className="text-gray-500">{k}</span>
                <b>{v}</b>
              </span>
            ))}
            <span className="flex justify-between">
              <span className="text-gray-500">Status</span>
              <b className="text-green-700">Confirmed</b>
            </span>
          </span>
        </>
      )}
    </div>
  );
}

// ---------- Content ----------
const PROOF = [
  ["Wallets on AlloX", "2.7M", "as of Nov 27, 2026"],
  ["Invested onchain", "$64M", "as of Nov 27, 2026"],
  ["Narratives", "16", "plus tokenized stocks"],
  ["Chains", "5", "in one integration"],
];

const FEATURES = [
  { t: "AI portfolio builder", d: "Users pick a narrative, an amount and a risk level. The AI chooses the tokens and weights.", Icon: Cpu, cls: "bg-indigo-100 text-indigo-700" },
  { t: "Cross chain execution", d: "One payment funds a portfolio across chains. Users never bridge.", Icon: Link2, cls: "bg-cyan-100 text-cyan-700" },
  { t: "Best price routing", d: "Orders go through leading DEX aggregators for the best fill.", Icon: TrendingUp, cls: "bg-green-100 text-green-700" },
  { t: "Tokenized stocks", d: "US stocks and ETFs onchain, on the chains that support them.", Icon: ChartLine, cls: "bg-orange-100 text-orange-700" },
  { t: "Market data", d: "Sentiment, narratives and trending tokens from Crypto Pulse.", Icon: Activity, cls: "bg-fuchsia-100 text-fuchsia-700" },
  { t: "Portfolio management", d: "Live value and P&L, plus partial or full sells.", Icon: RefreshCw, cls: "bg-gray-100 text-gray-900" },
];

const CASES = [
  { t: "Wallets", Icon: Wallet, host: "yourwallet.app", d: "Add an Invest tab next to Send and Swap. Users turn idle balances into diversified portfolios without leaving the wallet.", pts: ["Uses the wallet your users already have", "New revenue on balances that sit idle", "No custody, no extra compliance surface"] },
  { t: "Exchanges and DEXs", Icon: ArrowLeftRight, host: "yourdex.xyz", d: "Offer one click narrative baskets on top of single token swaps. Higher order size, stickier users.", pts: ["Baskets routed at best price", "Works on top of your own liquidity", "Revenue share on every portfolio"] },
  { t: "Fintech and neobanks", Icon: Landmark, host: "yourbank.com", d: "Give customers crypto and tokenized stocks exposure with a guided, risk based builder.", pts: ["Risk profiles from conservative to aggressive", "Crypto narratives plus tokenized stocks", "White label UI that matches your brand"] },
  { t: "AI agents and bots", Icon: Bot, host: "Your Telegram bot", d: "Let your agent build, buy and sell portfolios from a single prompt through the API.", pts: ["Plain language in, portfolio out", "Programmatic buy, sell and rebalance", "Built for Telegram, Discord and chat apps"] },
  { t: "Games and communities", Icon: Gamepad2, host: "yourgame.gg", d: "Turn rewards and in game earnings into real portfolios. A new reason for players to come back.", pts: ["Portfolios from rewards and earnings", "Community themed baskets", "Engagement that pays you back"] },
  { t: "Media and content", Icon: Newspaper, host: "yournews.com", d: "Turn a market story into action. Readers buy the narrative they just read about, right on the page.", pts: ["Embed next to any article", "Narratives match your coverage", "Monetize content without ads"] },
];

const STEPS = [
  ["Talk to us", "Tell us about your product. We set you up with a partner ID and keys.", "Day 1"],
  ["Integrate", "Embed the widget, drop in React components or call the API.", "Minutes to days"],
  ["Go live", "Your users build portfolios inside your app, from their own wallets.", "Launch"],
  ["Earn", "Get a share of the fee on every portfolio built through your integration.", "Ongoing"],
];

const EARN_PTS = [
  "Revenue on every portfolio built through your app",
  "Reporting on volume and earnings",
];
const VOLS: [number, string][] = [
  [100_000, "$100K"],
  [500_000, "$500K"],
  [1_000_000, "$1M"],
  [5_000_000, "$5M"],
  [10_000_000, "$10M"],
];
const SHARES = [20, 30, 40, 50];
const FEE = 0.0025;
const money = (v: number) => "$" + Math.round(v).toLocaleString("en-US");

const TRUST = [
  { t: "Non custodial by design", d: "Users sign every transaction in their own wallet. Funds never touch AlloX or your servers.", Icon: ShieldCheck },
  { t: "Audited by CertiK", d: "Grade A rating and a Skynet score of 84.08.", Icon: CircleCheck },
  { t: "Price protection", d: "Quotes are checked before every fill. Assets with a bad price feed are never traded.", Icon: Clock },
];

const BACKERS = [
  { name: "YZi Labs", src: "/images/backers/yzi-labs.png", h: "h-[30px]" },
  { name: "Zerra Ventures", src: "/images/backers/zerra-ventures.png", h: "h-11" },
  { name: "Sonar by Echo", src: "/images/backers/sonar-echo.png", h: "h-[42px]" },
];

const FAQ = [
  ["Which chains are supported?", "BNB Chain, Base, Ethereum, Arbitrum and Robinhood Chain. New chains are added to the SDK as they go live on AlloX."],
  ["How is the revenue share calculated?", "AlloX charges 0.25% when a portfolio is built and when it is sold. Your share of that fee, and how often it is paid out, are agreed when you sign up."],
  ["Can the UI match my brand?", "Yes. The widget and the React components take your colors, fonts and copy."],
  ["How long does an integration take?", "The widget takes a few lines of code. React and API integrations depend on how much you customize. We scope it with you on the first call."],
];

const INTS = ["Widget", "React", "API", "Not sure yet"];
const MAUS = ["Under 10K", "10K to 100K", "100K to 1M", "1M+"];
const CONTACT_EMAIL = "contact@allox.ai";

// Toggle button used by the estimator and the contact form
function Chip({
  on,
  onClick,
  className = "",
  children,
}: {
  on: boolean;
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`border text-[13px] font-semibold cursor-pointer transition-colors ${
        on
          ? "bg-gray-900 text-white border-gray-900"
          : "bg-white text-gray-900 border-gray-200 hover:border-gray-400"
      } ${className}`}
    >
      {children}
    </button>
  );
}

// The contact card sits on a fixed dark section, so its colors are fixed too
function FormChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`h-9 px-[13px] rounded-full border text-xs font-semibold cursor-pointer ${
        on
          ? "bg-[#111827] text-[#fff] border-[#111827]"
          : "bg-[#fff] text-[#111827] border-[#e5e7eb]"
      }`}
    >
      {children}
    </button>
  );
}

const FIELD = "flex flex-col gap-1.5 text-xs font-semibold text-[#374151]";
const INPUT =
  "h-11 px-3.5 rounded-xl border border-[#e5e7eb] bg-[#fff] text-sm font-medium text-[#111827] placeholder:text-[#9ca3af] outline-none focus:border-[#111827]";

export function SdkPage() {
  const [tab, setTab] = useState<CodeTab>("widget");
  const [uc, setUc] = useState(0);
  const [vol, setVol] = useState(1_000_000);
  const [share, setShare] = useState(30);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [integ, setInteg] = useState("Widget");
  const [mau, setMau] = useState("10K to 100K");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "SDK";
  }, []);

  const fee = vol * FEE;
  const mine = (fee * share) / 100;
  const c = CASES[uc];

  // ponytail: no backend for this form yet, so it opens the user's email app pre-filled.
  // Swap for a POST to the real endpoint once one exists.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const body = [
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      `Project: ${f.project}`,
      `Website: ${f.website || "-"}`,
      `Integration: ${integ}`,
      `Monthly active users: ${mau}`,
      "",
      f.notes,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `SDK integration: ${f.project}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-pattern">
      <div className="relative pt-32 pb-24 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col">
          {/* Hero */}
          <GlassCard className="relative overflow-hidden p-8 md:p-14 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-10 items-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 1150 520"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none stroke-gray-100"
            >
              <line x1="0" y1="130" x2="1150" y2="130" />
              <line x1="0" y1="260" x2="1150" y2="260" />
              <line x1="0" y1="390" x2="1150" y2="390" />
              <line x1="575" y1="0" x2="575" y2="520" />
              <line x1="862" y1="0" x2="862" y2="520" />
            </svg>
            <svg
              aria-hidden="true"
              width="620"
              height="620"
              viewBox="0 0 560 560"
              className="hidden md:block absolute -right-[140px] top-1/2 -mt-[310px] pointer-events-none"
            >
              <g fill="none" className="stroke-gray-200">
                <circle cx="280" cy="280" r="270" />
                <circle cx="280" cy="280" r="215" strokeDasharray="3 7" />
              </g>
              <g fill="none" strokeWidth="2.5" strokeLinecap="round">
                <path d="M280 10 A270 270 0 0 1 528 175" stroke="#6366f1" />
                <path d="M545 330 A270 270 0 0 1 380 531" stroke="#06b6d4" />
              </g>
              <circle cx="528" cy="175" r="5" fill="#6366f1" />
              <circle cx="380" cy="531" r="5" fill="#06b6d4" />
            </svg>

            <div className="relative flex flex-col gap-[18px]">
              <span className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-gray-500">
                <span className="w-6 h-[1.5px] bg-gray-900" />
                ALLOX SDK
              </span>
              <h1 className="text-5xl md:text-[56px] font-bold tracking-tight leading-[1.04]">
                AI portfolios, built into your app.
              </h1>
              <p className="text-[17px] text-gray-600 leading-relaxed">
                Give your users the AlloX portfolio builder inside your wallet,
                exchange or app. They invest from their own wallet. You earn a
                share of the fees.
              </p>
              <a
                href="#contact"
                className="self-start h-12 px-[22px] rounded-xl bg-black text-white hover:text-white text-sm font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                Talk to us
                <ArrowRight size={15} strokeWidth={2.4} />
              </a>
            </div>

            {/* Code window: fixed dark in both themes */}
            <div className="relative">
              <div className="rounded-[20px] bg-[#0a0a0b] shadow-[0_30px_60px_rgba(17,24,39,0.25)] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#ffffff14]">
                  <span className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="w-2.5 h-2.5 rounded-full bg-[#3f3f46]" />
                    ))}
                  </span>
                  <div
                    role="tablist"
                    aria-label="Integration type"
                    className="flex gap-1 p-[3px] rounded-[10px] bg-[#ffffff0f]"
                  >
                    {(Object.keys(CODE) as CodeTab[]).map((k) => (
                      <button
                        key={k}
                        type="button"
                        role="tab"
                        aria-selected={tab === k}
                        onClick={() => setTab(k)}
                        className={`h-7 px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                          tab === k ? "bg-[#fff] text-[#000]" : "text-[#a1a1aa] hover:text-[#fff]"
                        }`}
                      >
                        {CODE[k].label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="px-[22px] py-5 min-h-[260px] overflow-x-auto">
                  {/* key remounts the block so the typing animation replays per tab */}
                  <pre key={tab} className="m-0 font-mono text-[13px] leading-[1.75] text-[#e4e4e7]">
                    {CODE[tab].lines.map((line, i) => (
                      <span key={i} className="sdk-ln" style={{ animationDelay: `${0.25 + i * 0.16}s` }}>
                        {line.map((tok, j) =>
                          typeof tok === "string" ? tok : (
                            <span key={j} className={TOK[tok[0]]}>
                              {tok[1]}
                            </span>
                          ),
                        )}
                      </span>
                    ))}
                  </pre>
                </div>
                <div className="flex justify-between items-center gap-3 px-4 py-3 border-t border-[#ffffff14] text-[11px] text-[#71717a]">
                  <span>{CODE[tab].note}</span>
                  <span>Preview, final API ships with the docs</span>
                </div>
              </div>
              <CodeResult key={tab} tab={tab} />
            </div>
          </GlassCard>

          {/* Proof */}
          <section
            aria-label="AlloX in numbers"
            className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {PROOF.map(([k, v, s]) => (
              <GlassCard key={k} className="px-5 py-[18px] !rounded-[18px] flex flex-col gap-0.5">
                <span className="text-xs text-gray-500">{k}</span>
                <span className="text-2xl font-bold tracking-tight tabular-nums">{v}</span>
                <span className="text-xs text-gray-500">{s}</span>
              </GlassCard>
            ))}
          </section>

          {/* Features */}
          <div className="mt-[72px] flex flex-col gap-5">
            <Heading
              id="included"
              title="What's included"
              subtitle="The same engine that runs the AlloX app."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURES.map(({ t, d, Icon, cls }) => (
                <GlassCard key={t} hover className="p-6 flex gap-3.5 items-start">
                  <span className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${cls}`}>
                    <Icon size={20} />
                  </span>
                  <span className="flex flex-col gap-[5px]">
                    <b className="text-base">{t}</b>
                    <span className="text-[13px] text-gray-600 leading-relaxed">{d}</span>
                  </span>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Use cases */}
          <div className="mt-[72px] flex flex-col gap-6">
            <Heading
              id="use-cases"
              eyebrow="WHO IT'S FOR"
              title="Built for any app with users and wallets."
            />
            <GlassCard className="p-2 grid lg:grid-cols-[260px_minmax(0,1fr)] gap-2">
              <div
                role="tablist"
                aria-label="Use cases"
                aria-orientation="vertical"
                className="flex lg:flex-col gap-1 p-2 overflow-x-auto"
              >
                {CASES.map((u, i) => (
                  <button
                    key={u.t}
                    type="button"
                    role="tab"
                    aria-selected={uc === i}
                    onClick={() => setUc(i)}
                    className={`shrink-0 flex items-center gap-3 h-[52px] px-3.5 rounded-xl text-sm font-semibold text-left cursor-pointer transition-colors ${
                      uc === i ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <u.Icon size={18} />
                    {u.t}
                  </button>
                ))}
              </div>
              <div
                key={uc}
                className="sdk-fd rounded-2xl bg-gray-50 border border-gray-100 p-6 md:p-8 grid md:grid-cols-2 gap-7 items-center"
              >
                <span className="flex flex-col gap-3">
                  <b className="text-2xl tracking-tight">{c.t}</b>
                  <span className="text-sm text-gray-600 leading-relaxed">{c.d}</span>
                  <ul className="mt-1 flex flex-col gap-2">
                    {c.pts.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[13px] text-gray-700">
                        <Check size={16} strokeWidth={2.6} className="shrink-0 mt-0.5 text-green-600" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </span>
                <div
                  aria-hidden="true"
                  className="rounded-[18px] bg-white border border-gray-200 shadow-[0_16px_40px_rgba(17,24,39,0.08)] overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                    <span className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-[7px] bg-gray-200" />
                      <b className="text-[13px]">{c.host}</b>
                    </span>
                    {POWERED}
                  </div>
                  <div className="p-4 flex flex-col gap-2.5">
                    <span className="text-xs text-gray-500">Build a portfolio</span>
                    <span className="flex gap-1.5 flex-wrap">
                      <Pill on>AI</Pill>
                      <Pill>DeFi</Pill>
                      <Pill>RWA</Pill>
                      <Pill>Stocks</Pill>
                    </span>
                    <Bars segs={MIX} />
                    <span className="flex justify-between text-xs">
                      <span className="text-gray-500">4 tokens · Balanced</span>
                      <b>$100.00</b>
                    </span>
                    <span className="h-[38px] rounded-[10px] bg-black text-white flex items-center justify-center text-[13px] font-bold">
                      Buy portfolio
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* How it works */}
          <div className="mt-[72px] flex flex-col gap-6">
            <Heading
              id="how"
              eyebrow="HOW IT WORKS"
              title="From first call to first revenue in 4 steps."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STEPS.map(([t, d, tag], i) => (
                <GlassCard key={t} className="p-6 flex flex-col gap-3">
                  <span className="flex justify-between items-center">
                    <span className="w-[34px] h-[34px] rounded-full bg-gray-900 text-white text-[13px] font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500 px-2 py-[3px] rounded-md bg-gray-100">
                      {tag}
                    </span>
                  </span>
                  <b className="text-base">{t}</b>
                  <span className="text-[13px] text-gray-600 leading-relaxed">{d}</span>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Earn */}
          <div className="mt-[72px] grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-8 items-center">
            <div className="flex flex-col gap-3.5">
              <Heading
                id="earn"
                eyebrow="BUSINESS MODEL"
                title="Simple: we share the fee with you."
                subtitle="AlloX charges a 0.25% fee when a portfolio is built and when it is sold. Every portfolio your users create through the SDK earns you a share of that fee."
              />
              <ul className="flex flex-col gap-2.5">
                {EARN_PTS.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-gray-700">
                    <Check size={18} strokeWidth={2.6} className="shrink-0 mt-px text-green-600" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <GlassCard className="p-7 flex flex-col gap-[18px]">
              <span className="flex justify-between items-baseline">
                <b className="text-[17px]">Revenue estimator</b>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
                  Example share
                </span>
              </span>
              <span className="flex flex-col gap-2">
                <span className="flex justify-between gap-3 text-[13px]">
                  <span className="text-gray-500">Monthly portfolio volume from your users</span>
                  <b className="tabular-nums">{money(vol)}</b>
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {VOLS.map(([v, label]) => (
                    <Chip key={v} on={vol === v} onClick={() => setVol(v)} className="h-[38px] rounded-[10px]">
                      {label}
                    </Chip>
                  ))}
                </div>
              </span>
              <span className="flex flex-col gap-2">
                <span className="flex justify-between text-[13px]">
                  <span className="text-gray-500">Your share of the AlloX fee</span>
                  <b>{share}%</b>
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {SHARES.map((s) => (
                    <Chip key={s} on={share === s} onClick={() => setShare(s)} className="h-[38px] rounded-[10px]">
                      {s}%
                    </Chip>
                  ))}
                </div>
              </span>
              <div className="grid grid-cols-2 gap-2.5 pt-1.5">
                <span className="p-4 rounded-2xl bg-[#0a0a0b] text-[#fff] flex flex-col">
                  <span className="text-xs text-[#ffffff99]">You earn per month</span>
                  <b className="text-[28px] tracking-tight tabular-nums">{money(mine)}</b>
                </span>
                <span className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col">
                  <span className="text-xs text-gray-500">Per year</span>
                  <b className="text-[28px] tracking-tight tabular-nums">{money(mine * 12)}</b>
                </span>
              </div>
              <span className="text-[11px] text-gray-400">
                {money(vol)} × 0.25% fee = {money(fee)} in fees. Shares shown
                are examples, the actual split is agreed per partner. Counts
                the fee on portfolios built only.
              </span>
            </GlassCard>
          </div>

          {/* Security */}
          <div className="mt-[72px] flex flex-col gap-6">
            <Heading
              id="security"
              eyebrow="SECURITY"
              title="Your users keep their keys. Always."
            />
            <div className="grid md:grid-cols-3 gap-4">
              {TRUST.map(({ t, d, Icon }) => (
                <GlassCard key={t} className="p-6 flex gap-3.5 items-start">
                  <span className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-green-50 text-green-700">
                    <Icon size={20} />
                  </span>
                  <span className="flex flex-col gap-1.5">
                    <b className="text-base">{t}</b>
                    <span className="text-[13px] text-gray-600 leading-relaxed">{d}</span>
                  </span>
                </GlassCard>
              ))}
            </div>
            <GlassCard className="px-7 py-[22px] flex flex-col md:flex-row items-center justify-between gap-6">
              <span className="text-[11px] font-semibold tracking-[0.12em] text-gray-400">
                BACKED BY
              </span>
              <span className="flex-1 flex flex-wrap items-center justify-around gap-6">
                {BACKERS.map((b) => (
                  // white tile keeps the logos readable in dark mode
                  <span key={b.name} className="px-3 py-1.5 rounded-xl bg-[#fff]">
                    <img src={b.src} alt={b.name} className={`${b.h} w-auto`} />
                  </span>
                ))}
              </span>
            </GlassCard>
          </div>

          {/* FAQ */}
          <div className="mt-[72px] grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8">
            <Heading id="faq" eyebrow="FAQ" title="Questions" />
            <GlassCard className="px-6 py-1">
              {FAQ.map(([q, a], i) => {
                const open = openFaq === i;
                return (
                  <div key={q} className="border-b border-gray-100 last:border-b-0">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="w-full flex justify-between items-center gap-3 py-[18px] text-left text-[15px] font-semibold cursor-pointer"
                    >
                      {q}
                      <Plus
                        size={16}
                        strokeWidth={2.2}
                        className={`shrink-0 text-gray-500 transition-transform ${open ? "rotate-45" : ""}`}
                      />
                    </button>
                    {open && (
                      <p className="mb-[18px] text-sm text-gray-600 leading-relaxed sdk-fd">{a}</p>
                    )}
                  </div>
                );
              })}
            </GlassCard>
          </div>

          {/* Contact: fixed dark in both themes */}
          <section
            id="contact"
            aria-labelledby="contact-title"
            className="mt-[72px] scroll-mt-28 relative overflow-hidden p-8 md:p-11 rounded-[26px] bg-[#0a0a0b] text-[#fff] border border-[#ffffff14] grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10 items-start"
          >
            <svg
              aria-hidden="true"
              width="420"
              height="420"
              viewBox="0 0 420 420"
              fill="none"
              className="absolute -left-[150px] -bottom-[170px] opacity-[0.16] stroke-[#fff]"
            >
              <circle cx="210" cy="210" r="200" />
              <circle cx="210" cy="210" r="150" strokeDasharray="3 7" />
              <circle cx="210" cy="210" r="100" />
            </svg>
            <div className="relative flex flex-col gap-3">
              <span className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-[#a5b4fc]">
                <span className="w-6 h-[1.5px] bg-[#a5b4fc]" />
                GET IN TOUCH
              </span>
              <h2 id="contact-title" className="text-[32px] font-bold tracking-tight leading-tight">
                Let's talk about your integration.
              </h2>
              <p className="text-[15px] text-[#ffffffb3] leading-relaxed">
                Tell us what you're building and we'll set up a call.
              </p>
              <span className="text-[13px] text-[#ffffff8c]">
                Or email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#fff] hover:text-[#fff] underline">
                  {CONTACT_EMAIL}
                </a>
              </span>
            </div>

            <div className="relative rounded-[20px] bg-[#fff] text-[#111827] p-[26px]">
              {sent ? (
                <div className="min-h-[400px] flex flex-col items-center justify-center text-center gap-2.5 sdk-fd">
                  <span className="sdk-pop w-[60px] h-[60px] rounded-full bg-[#16a34a] text-[#fff] flex items-center justify-center">
                    <Check size={26} strokeWidth={3} />
                  </span>
                  <b className="text-xl">Your email app should be open.</b>
                  <span className="text-sm text-[#4b5563] max-w-[320px]">
                    Send the drafted message and we'll reply to set up a call.
                    Nothing opened? Email us at {CONTACT_EMAIL}.
                  </span>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-1.5 h-[38px] px-3.5 rounded-[10px] border border-[#e5e7eb] bg-[#fff] text-[13px] font-semibold cursor-pointer"
                  >
                    Back to the form
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="flex flex-col gap-3.5">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className={FIELD}>
                      Name
                      <input name="name" type="text" required placeholder="Your name" className={INPUT} />
                    </label>
                    <label className={FIELD}>
                      Work email
                      <input name="email" type="email" required placeholder="you@company.com" className={INPUT} />
                    </label>
                    <label className={FIELD}>
                      Project
                      <input name="project" type="text" required placeholder="Company or project" className={INPUT} />
                    </label>
                    <label className={FIELD}>
                      Website
                      <input name="website" type="url" placeholder="https://" className={INPUT} />
                    </label>
                  </div>
                  <span className={FIELD}>
                    How do you want to integrate?
                    <span role="group" aria-label="How do you want to integrate?" className="flex gap-1.5 flex-wrap">
                      {INTS.map((v) => (
                        <FormChip key={v} on={integ === v} onClick={() => setInteg(v)}>
                          {v}
                        </FormChip>
                      ))}
                    </span>
                  </span>
                  <span className={FIELD}>
                    Monthly active users
                    <span role="group" aria-label="Monthly active users" className="flex gap-1.5 flex-wrap">
                      {MAUS.map((v) => (
                        <FormChip key={v} on={mau === v} onClick={() => setMau(v)}>
                          {v}
                        </FormChip>
                      ))}
                    </span>
                  </span>
                  <label className={FIELD}>
                    Anything else?
                    <textarea
                      name="notes"
                      placeholder="What are you building?"
                      className={`${INPUT} h-24 py-3 resize-none`}
                    />
                  </label>
                  <button
                    type="submit"
                    className="h-[50px] rounded-xl bg-[#000] text-[#fff] text-[15px] font-bold cursor-pointer flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    Send
                    <ArrowRight size={15} strokeWidth={2.4} />
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
