import type { CSSProperties } from "react";
import styles from "./login.module.css";

// Sample data for the decorative background only (the "Pied Piper" demo company used on zeni.ai).
// [vendor, category, amount, flagged for expert review]
const TRANSACTIONS: [string, string, string, boolean?][] = [
  ["Amazon Web Services", "Cloud hosting", "4,182.60"],
  ["Gusto", "Payroll", "48,210.00"],
  ["Stripe payout", "Revenue", "+18,240.00"],
  ["WeWork", "Rent", "7,200.00"],
  ["Delta Air Lines", "Travel", "612.80"],
  ["Lumen Partners LLC", "Prof. services", "12,500.00", true],
  ["Slack", "Software", "1,284.00"],
  ["Google Workspace", "Software", "864.00"],
  ["Hooli · Inv #1042", "Deferred revenue", "+36,000.00"],
  ["Figma", "Software", "540.00"],
  ["Comcast Business", "Utilities", "329.99"],
  ["DoorDash", "Meals", "212.40"],
  ["Carta", "Legal & admin", "2,400.00", true],
  ["Uber", "Travel", "48.20"],
  ["Mercury interest", "Interest income", "+1,108.32"],
  ["Notion", "Software", "320.00"],
  ["Salesforce", "Software", "3,750.00"],
  ["Rippling", "Benefits", "9,860.00"],
  ["Office Depot", "Supplies", "187.63"],
  ["Brex card", "Meals", "146.25"],
];

const BARS = [44, 62, 50, 70, 58, 48];
const LINE = "M0 72 L30 64 L60 68 L90 52 L120 56 L150 42 L180 46 L210 32 L240 36 L270 22 L300 14";

/** Very subtle animated ledger: an AI scan line codes and ticks off transactions; charts draw in on the right. */
export function LedgerBackground() {
  return (
    <div className={styles.bg} aria-hidden="true">
      <div className={styles.ledger}>
        {TRANSACTIONS.map(([vendor, category, amount, flagged], i) => (
          <div
            key={vendor}
            className={styles.row}
            style={{ top: i * 44, "--dl": `${(i * 0.6).toFixed(1)}s` } as CSSProperties}
          >
            <span className={styles.vendor}>{vendor}</span>
            <span className={`${styles.pill} ${flagged ? styles.pillFlag : ""}`}>{category}</span>
            <span className={styles.amount}>{amount}</span>
            <span className={styles.tickBox}>
              <span className={`${styles.tick} ${flagged ? styles.tickFlag : ""}`} />
            </span>
          </div>
        ))}
      </div>

      <div className={styles.charts}>
        <div className="flex flex-col gap-1">
          <span className={styles.chartLabel}>CASH BALANCE</span>
          <span className={styles.chartValue}>$1,842,310</span>
          <svg viewBox="0 0 300 90" className="mt-1.5 h-20 w-full overflow-visible">
            <path className={styles.area} d={`${LINE} L300 90 L0 90 Z`} fill="rgba(111,224,191,0.06)" />
            <path
              className={styles.line}
              d={LINE}
              fill="none"
              stroke="rgba(111,224,191,0.45)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="0" y1="90" x2="300" y2="90" stroke="rgba(255,255,255,0.08)" />
          </svg>
          <div className="flex justify-between text-[10px] font-semibold">
            {["MAY", "JUN", "JUL", "AUG", "SEP", "OCT"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className={styles.chartLabel}>NET BURN · MONTHLY</span>
          <span className={styles.chartValue}>$96,420</span>
          <div className="mt-2 flex h-[70px] items-end gap-2.5 border-b border-white/[0.08]">
            {BARS.map((h, i) => (
              <span
                key={i}
                className={styles.bar}
                style={
                  {
                    height: h,
                    background: i === BARS.length - 1 ? "rgba(238,186,125,0.35)" : "rgba(111,224,191,0.22)",
                    "--dl": `${i * 0.25}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className={`${styles.chartLabel} flex justify-between`}>
            <span>OCTOBER CLOSE</span>
            <span>16 / 16 RECONCILED</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
            <div className={styles.fill} />
          </div>
        </div>
      </div>

      <div className={styles.scan}>
        <svg className={styles.sparkle} style={{ right: "5%", bottom: -9 }} width="18" height="18" viewBox="0 0 24 24">
          <defs>
            <linearGradient id="zu-sparkle" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#EE609C" />
              <stop offset="1" stopColor="#7135FF" />
            </linearGradient>
          </defs>
          <path fill="url(#zu-sparkle)" d="M12 2c.6 4.8 2.7 7.4 8 8-5.3.6-7.4 3.2-8 8-.6-4.8-2.7-7.4-8-8 5.3-.6 7.4-3.2 8-8z" />
        </svg>
        <svg
          className={styles.sparkle}
          style={{ left: "5%", bottom: -7, animationDelay: "1.2s" }}
          width="14"
          height="14"
          viewBox="0 0 24 24"
        >
          <path fill="url(#zu-sparkle)" d="M12 2c.6 4.8 2.7 7.4 8 8-5.3.6-7.4 3.2-8 8-.6-4.8-2.7-7.4-8-8 5.3-.6 7.4-3.2 8-8z" />
        </svg>
      </div>
    </div>
  );
}
