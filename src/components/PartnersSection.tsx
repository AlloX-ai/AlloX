import { motion } from "motion/react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GlassCard } from "./GlassCard";
import binanceLaptop from "../assets/binanceLaptop.png";
import yziDots from "../assets/yziDots.svg";

const partners = [
  { name: "BNB Chain", icon: "bnbChain.svg" },
  { name: "YZi Labs", icon: "yziLabs.png" },
  { name: "Base", icon: "base.svg" },
  { name: "Binance Wallet", icon: "binanceWallet.svg" },
  { name: "TrustWallet", icon: "trustWallet.svg" },
  { name: "Gate Wallet", icon: "gateWallet.svg" },
  { name: "Zerra Ventures", icon: "zerraVentures.svg" },
  { name: "XPIN Network", icon: "xpinNetwork.svg" },
  { name: "SWFT BLOCKCHAIN", icon: "swftBlockchain.svg" },
  { name: "Bridgers", icon: "bridgers.svg" },
  { name: "OKX Wallet", icon: "okxWallet.svg" },
  { name: "PancakeSwap", icon: "pancakeSwap.svg" },
  { name: "Simplicity Group", icon: "simplicityGroup.svg" },
  { name: "ChainGPT", icon: "chainGpt.svg" },
  { name: "Oortech", icon: "oortech.svg" },
  { name: "iMe", icon: "iMe.svg" },
  { name: "MoonWhale", icon: "moonWhale.svg" },
  { name: "World Mobile", icon: "worldMobile.svg" },
  { name: "World of Dypians", icon: "wod.svg" },
  { name: "Mansory", icon: "mansory.png" },
  { name: "4AI", icon: "4ai.png" },
  { name: "Syndicate", icon: "syndicate.png" },
  { name: "Gate DEX", icon: "gate.svg" },
  { name: "Aspecta", icon: "aspecta.png" },
  { name: "Sonar by Echo", icon: "echo.png" },
  { name: "4D Labs", icon: "4DLabs.png" },
  { name: "Moss AI", icon: "mossAi.png" },
  { name: "Renaiss Protocol", icon: "renaissProtocol.png" },
  { name: "Gen Layer", icon: "genLayer.png" },

];

export function PartnersSection({ className = "py-24 px-6" }: { className?: string }) {
  return (
    <section className={`bg-gradient-to-b from-gray-50/50 to-transparent ${className}`}>
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Partners & Backers</h2>
          <p className="text-xl text-gray-600">
            Collaborating with industry leaders to shape the future
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <section
            aria-label="YZi Labs EASY Residency Season 5"
            className="rounded-2xl overflow-hidden mb-8 text-[#181A1E] bg-[#F0B90B] border border-[#181A1E]"
          >
            <div
              className="flex flex-wrap items-center justify-between gap-8 px-8 md:px-12 py-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(24,26,30,0.18) 1.4px, rgba(0,0,0,0) 1.7px)",
                backgroundSize: "18px 18px",
                backgroundPosition: "right top",
              }}
            >
              <div className="flex flex-col gap-5 min-w-0" style={{ flex: "999 1 520px" }}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <svg width="22" height="26" viewBox="0 0 73 84" fill="#181A1E" aria-hidden="true">
                      <path d="M36 0L48.5 7.5L36 15L23.5 7.5Z" />
                      <path d="M36 68.8L48.5 76.3L36 84L23.5 76.3Z" />
                      <path fillRule="evenodd" d="M11.5 14L36 28.2L61.5 14L73 20.8V63.2L61.5 70L36 55.8L11.5 70L0 63.2V20.8Z M11.8 26.8L36 41.8L11.8 56.8Z M61 26.8L36 41.8L61 56.8Z" />
                    </svg>
                    <span className="font-['Space_Grotesk'] font-bold text-[19px] tracking-[-0.3px]">
                      YZiLabs
                    </span>
                  </div>
                  <span className="w-px h-[18px] bg-[#181A1E]" aria-hidden="true" />
                  <span className="text-[15px] font-medium">EASY Residency</span>
                  <span className="font-['Space_Grotesk'] text-xs font-bold tracking-[0.6px] uppercase bg-[#181A1E] text-[#F0B90B] px-2.5 py-[5px] rounded">
                    Season 5
                  </span>
                </div>

                <div className="flex items-center gap-3 font-['Space_Grotesk'] text-xs font-bold tracking-[0.8px] uppercase">
                  <span>Season 5 · Backed by YZi Labs</span>
                  <svg width="96" height="8" viewBox="0 0 96 8" aria-hidden="true">
                    <line x1="0" y1="4" x2="92" y2="4" stroke="#181A1E" strokeWidth="1.2" />
                    <circle cx="92" cy="4" r="2.5" fill="#181A1E" />
                  </svg>
                </div>

                <h3 className="m-0 font-['Space_Grotesk'] text-4xl md:text-[44px] leading-[1.08] font-bold tracking-[-1.2px]">
                  Building with YZi Labs.
                </h3>

                <p className="m-0 max-w-[620px] text-[17px] leading-relaxed text-[#181A1E]/80">
                  AlloX was selected for EASY Residency Season 5, the flagship
                  incubation program of YZi Labs, co-building with YZi Labs
                  investors on GTM, capital strategy and growth.
                </p>

                <div className="pt-1">
                  <a
                    href="https://www.yzilabs.com/easy-residency"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-12 px-[22px] bg-[#181A1E] hover:bg-[#000] text-[#fff] hover:text-[#fff] font-['Space_Grotesk'] font-bold text-[15px] no-underline rounded transition-colors"
                  >
                    View on YZi Labs
                    <ArrowRight size={14} strokeWidth={2.4} />
                  </a>
                </div>
              </div>

              <div
                className="relative flex justify-center items-center min-h-[280px]"
                style={{ flex: "1 1 260px" }}
              >
                <img src={yziDots} alt="" className="w-[300px] h-[300px]" />
                <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#181A1E] text-[#F0B90B] px-3.5 py-2 rounded font-['Space_Grotesk'] font-bold text-[13px] tracking-[0.4px] whitespace-nowrap">
                  EASY Residency S5 <span className="text-[#fff]">× AlloX</span>
                </div>
              </div>
            </div>
          </section>

          <div
            className="rounded-2xl overflow-hidden relative mb-8"
            style={{
              background: "#181410",
              border: "1px solid rgba(240,185,11,0.25)",
            }}
          >
            {/* Gold glow top-right */}
            <div
              className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{
                background: "#f0b90b",
                transform: "translate(30%, -30%)",
              }}
            />

            <div className="relative flex flex-col md:flex-row items-center gap-0">
              {/* Left: text */}
              <div className="flex-1 px-8 py-8">
                {/* Binance Wallet wordmark */}
                <div className="flex items-center gap-2.5 mb-5">
                  {/* Binance logo mark */}
                  <img
                    src="https://cdn.allox.ai/allox/tokens/binanceLogo.svg"
                    className="w-6 h-6"
                    alt=""
                  />
                  <span
                    className="text-sm font-bold"
                    style={{ color: "#F0B90B" }}
                  >
                    Binance Wallet
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{
                      background: "rgba(240,185,11,0.15)",
                      color: "#F0B90B",
                      border: "1px solid rgba(240,185,11,0.3)",
                    }}
                  >
                    Exclusive
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[#fff] leading-snug mb-3">
                  Exclusive Campaign
                  <br />
                  with Binance Wallet
                </h3>
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  AlloX was featured as an Exclusive Campaign on Binance
                  Wallet under the Booster format, with 86.29K KYC-verified
                  users joining the campaign.
                </p>

                <a
                  href="https://web3.binance.com/en/booster/47/5104555967354361344?chain=bsc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-bold text-sm px-5 py-2.5 rounded-xl transition-all hover:opacity-90"
                  style={{ background: "#F0B90B", color: "#181410" }}
                >
                  View on Binance Wallet
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Right: laptop mockup */}
              <div className="flex-shrink-0 px-6 py-8 flex items-center justify-center">
                <div className="relative w-72">
                  <img
                    src={binanceLaptop}
                    alt="AlloX Exclusive Campaign on Binance Wallet"
                    className="w-full h-full object-cover object-top"
                  />{" "}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {partners.map((partner) => (
            <GlassCard className="p-8 flex items-center justify-center hover:scale-105 transition-transform duration-300" key={partner.name}>
              <div className="text-center">
                <img
                  src={`https://cdn.allox.ai/allox/partners/${partner.icon}`}
                  alt={partner.name}
                  className="h-12 mx-auto mb-4"
                />
                <p className="text-xs font-medium text-gray-600">
                  {partner.name}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
