import { MARKETMOVER_MARK, marketMoverHref } from "@/lib/marketmover";

/**
 * Cross-site strip linking every project in the 0 Series. The same bar lives at
 * the top of each sister site so they all point at one another.
 */
const SITES: { key: string; label: string; href: string; logo?: string }[] = [
  { key: "f1", label: "F1Slam", href: "https://f1slam.com" },
  { key: "afl", label: "AFL 23-0", href: "https://afl23-0.com" },
  { key: "nrl", label: "NRL 24-0", href: "https://nrl24-0.com" },
  { key: "nba", label: "NBA 82-0", href: "https://nba82-0.com" },
  { key: "nbl", label: "NBL 33-0", href: "https://nbl33-0.com" },
  { key: "mlb", label: "MLB 162-0", href: "https://mlb162-0.com" },
  { key: "football", label: "Football Invincibles", href: "https://footballinvincibles.com" },
  { key: "tennis", label: "Tennis Slam", href: "https://grandtennisslam.com" },
  { key: "marketmover", label: "MarketMover", href: marketMoverHref("sister_bar"), logo: MARKETMOVER_MARK },
];

const PORTFOLIO = { label: "Daniel Tomaro", href: "https://danieltomaro.com" };

export default function SisterSites({ active }: { active: string }) {
  return (
    <div style={{ background: "#04080699", borderBottom: "1px solid var(--border)" }}>
      <div className="sister-bar" role="navigation" aria-label="Sister sites">
        <span style={{ color: "var(--muted)", marginRight: 2, fontWeight: 700, fontSize: ".7rem" }}>
          THE 0 SERIES ·
        </span>
        {SITES.map((s) =>
          s.key === active ? (
            <span key={s.key} className="sister-link" data-active="true" aria-current="page">{s.label}</span>
          ) : (
            <a key={s.key} className="sister-link" href={s.href}>
              {s.logo ? <img src={s.logo} alt="" width={14} height={14} className="sister-mark" /> : null}
              {s.label}
            </a>
          )
        )}
        <span className="sister-sep" aria-hidden>
          ·
        </span>
        <a
          className="sister-link"
          href={PORTFOLIO.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {PORTFOLIO.label}
        </a>
      </div>
    </div>
  );
}
