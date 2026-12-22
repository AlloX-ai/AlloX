import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  Star,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { PartnersSection } from "../components/PartnersSection";
import { AllocationCard, EmissionsCard, UtilityGrid } from "./TokenomicsPage";

const BACKERS = [
  { name: "YZi Labs", icon: "yzi-labs.png", h: "h-[22px]" },
  { name: "Zerra Ventures", icon: "zerra-ventures.png", h: "h-[30px]" },
  { name: "Sonar by Echo", icon: "sonar-echo.png", h: "h-[30px]" },
];

type RoadStatus = "done" | "next" | "up";
const ROAD: { title: string; desc: string; status: RoadStatus }[] = [
  {
    title: "Private round",
    desc: "Strategic investors and KOLs",
    status: "done",
  },
  {
    title: "Community Sale",
    desc: "Closed Oct 19, 2026 on Sonar",
    status: "done",
  },
  {
    title: "Claim portal",
    desc: "Check eligibility and allocation",
    status: "next",
  },
  { title: "TGE", desc: "Date announced soon", status: "up" },
  { title: "Trading", desc: "Listings shared at TGE", status: "up" },
];
const ROAD_TAG: Record<RoadStatus, [string, string]> = {
  done: ["Done", "bg-gray-100 text-gray-700"],
  next: ["Next", "bg-indigo-50 text-indigo-700"],
  up: ["Upcoming", "bg-gray-50 text-gray-500"],
};

const FACTS = [
  ["Name", "AlloX", ""],
  ["Ticker", "ALLOX", ""],
  ["Total supply", "1,000,000,000", "fixed"],
  ["Unlocked at TGE", "150,020,000", "15.0% of supply"],
  ["Community Sale price", "$0.065", "$65M FDV"],
  ["Contract address", "Published at TGE", ""],
  ["Security", "CertiK audited", "Grade A · Skynet 84.08"],
];

const KPIS = [
  ["Wallets", "2.7M", "as of Nov 27, 2026"],
  ["Invested onchain", "$64M", "as of Nov 27, 2026"],
  ["Fully unlocked", "Month 48", "after TGE"],
];

// Newest first. Add an entry here to publish a new update.
type Tag = "product" | "token" | "campaign" | "milestone";
const UPDATES: { date: string; tag: Tag; title: string; desc: string }[] = [
  {
    date: "Dec 22 2026",
    tag: "milestone",
    title: "New Partnerships",
    desc: "We're joining forces with Renaiss Protocol and GenLayer to bring new opportunities, collaborations, and exciting experiences to our community. Two new partnerships, more to come!",
  },
  {
    date: "Dec 17 2026",
    tag: "product",
    title: "Volume League Season 3",
    desc: "Volume League is back for Season 3! Compete, climb the leaderboard, and share in the massive $100,000 prize pool.",
  },
  {
    date: "Dec 16 2026",
    tag: "product",
    title: "Stocks Upgraded",
    desc: "Build a stock portfolio in under 60 seconds. New Stocks page with your holdings, today's movers and search by market cap, 24h change and volume.",
  },
  {
    date: "Dec 08, 2026",
    tag: "product",
    title: "PancakeSwap Unified Swap API",
    desc: "Swaps now route through PancakeSwap's Unified Swap API on every chain AlloX supports, for more liquidity and better prices.",
  },
  {
    date: "Nov 28, 2026",
    tag: "milestone",
    title: "AlloX joins YZi Labs EASY Residency Season 5",
    desc: "Selected for the EASY Residency program run by YZi Labs.",
  },
  {
    date: "Nov 26, 2026",
    tag: "product",
    title: "Tokenized stocks live on Base and Ethereum",
    desc: "42 Coinbase stocks on Base and 24 xStocks on Ethereum. Buy straight to your own wallet.",
  },
  {
    date: "Nov 24, 2026",
    tag: "product",
    title: "Crypto Pulse is live",
    desc: "The whole market in 1 minute: how it feels, what moved and what fits your portfolio.",
  },
  {
    date: "Nov 10, 2026",
    tag: "product",
    title: "Cross chain portfolios are live",
    desc: "1 wallet. 1 payment. 1 portfolio. Build narrative portfolios across chains, no bridging headaches.",
  },
  {
    date: "Nov 9, 2026",
    tag: "product",
    title: "6 new narratives added",
    desc: "Perps and Derivatives, Liquid Staking, Oracles and Interop, Bitcoin Ecosystem, Exchange Tokens and RWA.",
  },
  {
    date: "Nov 5, 2026",
    tag: "milestone",
    title: "$60M invested onchain",
    desc: "Real capital sitting in user wallets, not trading volume.",
  },

];
const TAGS: Record<Tag, { label: string; dot: string; pill: string }> = {
  product: {
    label: "Product",
    dot: "bg-indigo-700",
    pill: "bg-indigo-50 text-indigo-700",
  },
  token: {
    label: "Token",
    dot: "bg-cyan-700",
    pill: "bg-cyan-50 text-cyan-700",
  },
  campaign: {
    label: "Campaign",
    dot: "bg-orange-700",
    pill: "bg-orange-50 text-orange-700",
  },
  milestone: {
    label: "Milestone",
    dot: "bg-green-700",
    pill: "bg-green-50 text-green-700",
  },
};

const STEPS = [
  {
    title: "Earn on AlloX",
    desc: "Build portfolios and join campaigns to collect Points and Gems.",
    Icon: Star,
  },
  {
    title: "Check eligibility",
    desc: "Open the claim portal to see what you can claim and from which wallet.",
    Icon: ShieldCheck,
  },
  {
    title: "Claim at TGE",
    desc: "Claim straight to your own wallet when TGE goes live. Non custodial, always.",
    Icon: Wallet,
  },
];

const FAQ = [
  [
    "When is TGE?",
    "It will be announced on our official social media channels.",
  ],
  [
    "Am I eligible for ALLOX?",
    "Users who earned Points or Gems in AlloX campaigns, and Community Sale buyers, can check their status in the claim portal before TGE.",
  ],
  [
    "How do Points and Gems convert?",
    "1 Gem converts to $5 in ALLOX at launch. Points also convert to ALLOX; the final rate is shared before TGE.",
  ],
  [
    "Which chain will ALLOX launch on?",
    "It will be announced on our official social media channels.",
  ],
  [
    "How do I stay safe?",
    "We will never DM you first. Only trust links posted by the AlloX team. Never share your seed phrase.",
  ],
];

const TOPICS = [
  "Investment opportunities",
  "Partnerships and integrations",
  "Press and media",
];

export function Heading({
  id,
  eyebrow,
  title,
  subtitle,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      {eyebrow && (
        <span className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-gray-500">
          <span className="w-6 h-[1.5px] bg-gray-900" />
          {eyebrow}
        </span>
      )}
      <h2 id={id} className="text-3xl font-bold tracking-tight">
        {title}
      </h2>
      {subtitle && <p className="text-gray-600">{subtitle}</p>}
    </div>
  );
}

export function TokenLaunchPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Token Launch";
  }, []);

  return (
    <div className="min-h-screen bg-pattern">
      <div className="relative pt-32 pb-24 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col">
          {/* Hero */}
          <GlassCard className="relative overflow-hidden p-8 md:p-14 min-h-[380px] flex flex-wrap items-center justify-between gap-8">
            <svg
              aria-hidden="true"
              viewBox="0 0 1150 380"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none stroke-gray-100"
            >
              <line x1="0" y1="95" x2="1150" y2="95" />
              <line x1="0" y1="190" x2="1150" y2="190" />
              <line x1="0" y1="285" x2="1150" y2="285" />
              <line x1="575" y1="0" x2="575" y2="380" />
              <line x1="862" y1="0" x2="862" y2="380" />
            </svg>

            <svg
              aria-hidden="true"
              width="560"
              height="560"
              viewBox="0 0 560 560"
              className="hidden md:block absolute -right-[60px] top-1/2 -mt-[280px] pointer-events-none"
            >
              <g fill="none" className="stroke-gray-200">
                <circle cx="280" cy="280" r="270" />
                <circle cx="280" cy="280" r="215" strokeDasharray="3 7" />
                <circle cx="280" cy="280" r="160" />
              </g>
              <g fill="none" strokeWidth="2.5" strokeLinecap="round">
                <path d="M280 10 A270 270 0 0 1 528 175" stroke="#6366f1" />
                <path d="M545 330 A270 270 0 0 1 380 531" stroke="#06b6d4" />
                <path d="M120 490 A270 270 0 0 1 40 400" stroke="#f97316" />
                <path d="M18 230 A270 270 0 0 1 60 120" stroke="#d946ef" />
              </g>
              <circle cx="528" cy="175" r="5" fill="#6366f1" />
              <circle cx="380" cy="531" r="5" fill="#06b6d4" />
              <circle cx="40" cy="400" r="5" fill="#f97316" />
              <circle cx="60" cy="120" r="5" fill="#d946ef" />
              <circle cx="128" cy="432" r="4" fill="#22c55e" />
              <g strokeWidth="1.5" className="stroke-gray-300">
                <line x1="280" y1="58" x2="280" y2="72" />
                <line x1="280" y1="488" x2="280" y2="502" />
                <line x1="58" y1="280" x2="72" y2="280" />
                <line x1="488" y1="280" x2="502" y2="280" />
              </g>
            </svg>

            <div className="relative flex-[1_1_420px] max-w-[560px] flex flex-col gap-4">
              <span className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-gray-500">
                <span className="w-6 h-[1.5px] bg-gray-900" />
                TOKEN GENERATION EVENT
              </span>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-none">
                Token Launch
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                ALLOX is coming onchain. The token behind AI built portfolios,
                earned by the people who use AlloX.
              </p>
              <div className="flex flex-col gap-2.5 mt-2.5">
                <span className="text-[11px] font-semibold tracking-[0.12em] text-gray-400">
                  BACKED BY
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {BACKERS.map((b) => (
                    <span
                      key={b.name}
                      className="h-[52px] px-4 rounded-[14px] bg-[#fff] border border-gray-200 flex items-center"
                    >
                      <img
                        src={`/images/backers/${b.icon}`}
                        alt={b.name}
                        className={`${b.h} w-auto`}
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Token coin */}
            <div
              role="img"
              aria-label="ALLOX token"
              className="relative shrink-0 w-[200px] h-[200px] md:w-[240px] md:h-[240px] mx-auto md:mx-0 md:mr-[60px]"
            >
              <span className="absolute left-6 right-6 -bottom-[18px] h-7 rounded-full bg-[rgba(17,24,39,0.22)] blur-[14px]" />
              <span className="absolute inset-0 rounded-full bg-[linear-gradient(145deg,#52525b_0%,#0a0a0b_45%,#27272a_100%)] shadow-[0_24px_50px_rgba(17,24,39,0.3),inset_0_2px_0_rgba(255,255,255,0.2),inset_0_-4px_8px_rgba(0,0,0,0.55)]" />
              <span className="absolute inset-[14px] rounded-full border-[1.5px] border-[rgba(255,255,255,0.16)] bg-[radial-gradient(circle_at_30%_25%,#2f2f35_0%,#111113_60%,#050506_100%)] shadow-[inset_0_3px_12px_rgba(0,0,0,0.6)]" />
              <span className="absolute inset-7 rounded-full border border-dashed border-[rgba(255,255,255,0.14)]" />
              <img
                src="/images/allox-token.png"
                alt=""
                className="absolute left-1/2 top-1/2 w-[46%] h-[46%] -translate-x-1/2 -translate-y-1/2 object-contain"
              />
              <span className="absolute inset-0 rounded-full bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.14)_45%,transparent_60%)]" />
              <span className="absolute -left-10 -bottom-1.5 flex flex-col px-3.5 py-2.5 rounded-[14px] bg-white border border-gray-200 shadow-[0_8px_24px_rgba(17,24,39,0.08)]">
                <span className="text-[11px] text-gray-500">TGE date</span>
                <b className="text-sm">Announced soon</b>
              </span>
            </div>
          </GlassCard>

          {/* Road to TGE */}
          <GlassCard className="mt-4 px-6 py-[22px] flex flex-col gap-4">
            <div className="flex flex-wrap justify-between items-baseline gap-2">
              <b className="text-base">Road to TGE</b>
              <span className="text-xs text-gray-500">
                Dates are confirmed on our official channels first
              </span>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-y-5">
              {ROAD.map((r, i) => {
                const [tag, tagCls] = ROAD_TAG[r.status];
                const last = i === ROAD.length - 1;
                return (
                  <li key={r.title} className="flex flex-col gap-2.5 pr-3.5">
                    <span className="flex items-center">
                      <span
                        className={`w-[26px] h-[26px] shrink-0 rounded-full border-2 flex items-center justify-center ${
                          r.status === "done"
                            ? "bg-gray-900 border-gray-900 text-white"
                            : r.status === "next"
                              ? "bg-white border-indigo-500"
                              : "bg-white border-gray-300"
                        }`}
                      >
                        {r.status === "done" && (
                          <Check size={12} strokeWidth={3.5} />
                        )}
                      </span>
                      <span
                        className={`flex-1 h-0.5 ml-1.5 ${last ? "" : r.status === "done" ? "bg-gray-900" : "bg-gray-200"}`}
                      />
                    </span>
                    <span className="flex flex-col">
                      <b className="text-sm">{r.title}</b>
                      <span className="text-xs text-gray-500">{r.desc}</span>
                    </span>
                    <span
                      className={`self-start text-[11px] font-bold px-2 py-0.5 rounded-md ${tagCls}`}
                    >
                      {tag}
                    </span>
                  </li>
                );
              })}
            </ol>
          </GlassCard>

          {/* Token + updates */}
          <div className="mt-14 grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] gap-4">
            <div className="flex flex-col gap-4 min-w-0">
              <Heading
                id="token"
                eyebrow="THE TOKEN"
                title="ALLOX at a glance"
                subtitle="Everything you need before TGE, in one place."
              />
              <GlassCard className="px-6 py-2">
                <dl>
                  {FACTS.map(([k, v, note]) => (
                    <div
                      key={k}
                      className="grid grid-cols-[120px_minmax(0,1fr)] sm:grid-cols-[200px_minmax(0,1fr)] gap-4 items-center py-3.5 border-b border-gray-100 last:border-b-0"
                    >
                      <dt className="text-[13px] text-gray-500">{k}</dt>
                      <dd className="flex flex-wrap items-center gap-2">
                        <b className="text-[15px] tabular-nums">{v}</b>
                        {note && (
                          <span className="text-xs text-gray-500">{note}</span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </GlassCard>
             
            </div>

            {/* Absolute on lg so the left column alone sets the row height */}
            <div className="relative h-[480px] lg:h-auto">
            <GlassCard className="absolute inset-0 px-5 pt-5 pb-2.5 flex flex-col gap-3">
              <h2
                id="updates"
                className="text-[17px] font-bold flex items-center gap-2"
              >
                Latest updates
              </h2>
              <ol
                aria-labelledby="updates"
                tabIndex={0}
                className="flex-1 min-h-0 overflow-y-auto flex flex-col"
              >
                {UPDATES.map((u) => {
                  const t = TAGS[u.tag];
                  return (
                    <li
                      key={u.title}
                      className="grid grid-cols-[14px_minmax(0,1fr)] gap-3 px-1.5 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <span className="flex flex-col items-center pt-[5px]">
                        <span
                          className={`w-[9px] h-[9px] rounded-full ${t.dot}`}
                        />
                        <span className="flex-1 w-[1.5px] bg-gray-100 mt-1" />
                      </span>
                      <span className="flex flex-col gap-[3px]">
                        <span className="flex items-center gap-2">
                          <span className="text-[11px] font-semibold text-gray-500 tabular-nums">
                            {u.date}
                          </span>
                          <span
                            className={`text-[10px] font-bold tracking-[0.04em] uppercase px-1.5 py-px rounded-[5px] ${t.pill}`}
                          >
                            {t.label}
                          </span>
                        </span>
                        <b className="text-[13px] leading-snug">{u.title}</b>
                        <span className="text-xs text-gray-500 leading-normal">
                          {u.desc}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </GlassCard>
            </div>
          </div>

          {/* Partners & Backers */}
          <PartnersSection className="mt-[72px]" />

          {/* How to get */}
          <div className="mt-[72px] flex flex-col gap-5">
            <Heading
              id="how-to-get"
              eyebrow="FOR USERS"
              title="How to get ALLOX"
              subtitle="Most of the supply goes to the people who use AlloX."
            />
            <div className="grid md:grid-cols-3 gap-4">
              {STEPS.map(({ title, desc, Icon }, i) => (
                <GlassCard
                  key={title}
                  hover
                  className="p-[26px] flex flex-col gap-3"
                >
                  <span className="flex justify-between items-center">
                    <span className="w-11 h-11 rounded-xl bg-gray-900 text-white flex items-center justify-center">
                      <Icon size={20} />
                    </span>
                    <span className="text-[32px] font-extrabold text-gray-100">
                      {i + 1}
                    </span>
                  </span>
                  <b className="text-lg">{title}</b>
                  <span className="text-sm text-gray-600 leading-relaxed">
                    {desc}
                  </span>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Allocation */}
          <div className="mt-[72px] flex flex-wrap justify-between items-end gap-3">
            <Heading
              id="allocation"
              eyebrow="TOKENOMICS"
              title="Allocation"
              subtitle="1,000,000,000 ALLOX across five tranches. 70% to community and ecosystem."
            />
           
          </div>
          <AllocationCard className="mt-5" />

          {/* Utility */}
          <div className="mt-[72px]">
            <Heading
              id="utility"
              title="Utility"
              subtitle="What holding ALLOX unlocks on AlloX."
            />
          </div>
          <UtilityGrid className="mt-5" />

          {/* Emissions */}
          <div className="mt-[72px]">
            <Heading
              id="emissions"
              title="Emissions"
              subtitle="How much ALLOX is unlocked over time, by tranche."
            />
          </div>
          <EmissionsCard className="mt-5" initialMark={0} />

          {/* FAQ */}
          <div className="mt-[72px] grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8">
            <Heading
              id="faq"
              eyebrow="FAQ"
              title="Questions about TGE"
              subtitle="Can't find your answer? Reach out below."
            />
            <GlassCard className="px-6 py-1.5">
              {FAQ.map(([q, a], i) => {
                const open = openFaq === i;
                return (
                  <div
                    key={q}
                    className="border-b border-gray-100 last:border-b-0"
                  >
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
                      <p className="mb-[18px] text-sm text-gray-600 leading-relaxed">
                        {a}
                      </p>
                    )}
                  </div>
                );
              })}
            </GlassCard>
          </div>

          {/* Contact */}
          <section
            aria-labelledby="contact"
            className="mt-[72px] relative overflow-hidden px-8 md:px-11 py-10 rounded-[26px] bg-[#0a0a0b] text-[#fff] border border-[#ffffff14] grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-8 items-center"
          >
            <svg
              aria-hidden="true"
              width="420"
              height="420"
              viewBox="0 0 420 420"
              className="absolute -right-[120px] -top-[120px] opacity-20 stroke-[#fff]"
              fill="none"
            >
              <circle cx="210" cy="210" r="200" />
              <circle cx="210" cy="210" r="150" strokeDasharray="3 7" />
              <circle cx="210" cy="210" r="100" />
            </svg>
            <div className="relative flex flex-col gap-2.5">
              <span className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-[#a5b4fc]">
                <span className="w-6 h-[1.5px] bg-[#a5b4fc]" />
                GET IN TOUCH
              </span>
              <h2
                id="contact"
                className="text-[32px] font-extrabold tracking-tight leading-tight"
              >
                Investing, partnering or writing about us?
              </h2>
              <p className="text-[15px] text-[#ffffffb3]">
                Tell us what you have in mind. The team reviews every inquiry
                and replies within a few working days.
              </p>
            </div>
            <div className="relative flex flex-col gap-2.5">
              {TOPICS.map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-[#ffffff0f] border border-[#ffffff1a] text-[13px]"
                >
                  <Check
                    size={15}
                    strokeWidth={2.2}
                    className="text-[#a5b4fc]"
                  />
                  {t}
                </span>
              ))}
              {/* TODO: replace with the real contact form URL */}
              <a
                href="https://forms.gle/BjftpzfpQNG3PmG59"
                target="_blank"
                rel="noreferrer"
                className="mt-1 h-12 rounded-xl bg-[#fff] text-[#000] hover:text-[#000] text-sm font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Contact us
                <ArrowUpRight size={14} strokeWidth={2.4} />
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
