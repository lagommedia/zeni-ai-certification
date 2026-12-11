import Image from "next/image";
import { Award, BookOpen, Check, Play } from "lucide-react";
import { LedgerBackground } from "./ledger-background";
import styles from "./login.module.css";
import { TypedPhrase } from "./typed-phrase";

const ERROR_MESSAGES: Record<string, string> = {
  domain: "That Google account doesn't have access. Use your @zeni.ai account, or the address you were invited with.",
  revoked: "Your access has been removed. Contact your Zeni administrator.",
  oauth: "Something went wrong signing in with Google. Please try again.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const errorMessage = error ? (ERROR_MESSAGES[error] ?? ERROR_MESSAGES.oauth) : null;

  return (
    <div className={styles.page}>
      <LedgerBackground />

      <header className="relative flex flex-wrap items-center justify-between gap-4 px-6 py-7 sm:px-14">
        <div className="flex items-center gap-3">
          <Image src="/brand/zeni-logo-dark-bg.svg" alt="Zeni" width={88} height={26} priority />
          <span className="border-l border-[#97C3B9]/35 pl-3 text-[15px] font-semibold text-[#97C3B9]">University</span>
        </div>
        <a href="https://www.zeni.ai" className="text-sm font-semibold text-[#D5E7E3] hover:text-white">
          Back to zeni.ai
        </a>
      </header>

      <div className="relative mx-auto flex max-w-[1000px] flex-col items-center gap-[30px] px-6 pb-16 pt-8 text-center sm:pt-12">
        <div className="flex flex-col items-center gap-[18px]">
          <h1 className="m-0 text-[44px] font-semibold leading-none tracking-[-0.045em] sm:text-[72px]">
            <span className="sr-only">Learn to review, reconcile and close the books with AI.</span>
            <span aria-hidden="true">
              Learn to
              <br />
            </span>
            <TypedPhrase />
          </h1>
          <p className="m-0 max-w-[600px] text-lg leading-relaxed text-white/70">
            Short readings, narrated walkthroughs and hands-on labs that teach you to work alongside Zeni&rsquo;s AI
            Accountant and AI CFO.
          </p>
        </div>

        <main className={`${styles.glass} flex w-full max-w-[440px] flex-col gap-4 rounded-2xl p-[26px] text-left`}>
          <h2 className="m-0 text-[17px] font-semibold">Sign in to keep learning</h2>
          {errorMessage && (
            <p role="alert" className="m-0 rounded-lg bg-[#EB535D]/15 px-4 py-3 text-sm text-[#FFC2C6]">
              {errorMessage}
            </p>
          )}
          <a
            href="/api/auth/google"
            className={`${styles.googleButton} flex h-[52px] items-center justify-center gap-3 rounded-full text-base font-bold`}
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-white">
              <GoogleIcon className="size-4" />
            </span>
            Sign in with Google
          </a>
          <p className="m-0 text-[13.5px] leading-normal text-white/65">
            Use your Zeni Google account, or the Google account you were invited with.
          </p>
        </main>

        <ul className="m-0 grid w-full max-w-[880px] list-none grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-3 p-0 text-left">
          {FEATURES.map((f, i) => (
            <li
              key={f.title}
              className={`${styles.chip} flex items-center gap-3 rounded-xl px-4 py-3.5`}
              style={{ animationDelay: `${0.3 + i * 0.15}s` }}
            >
              <span className="flex size-9 flex-none items-center justify-center rounded-[9px] bg-[#6FE0BF]/15">
                <f.Icon className="size-[18px] text-[#6FE0BF]" aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold">{f.title}</span>
                <span className="text-[12.5px] text-white/60">{f.detail}</span>
              </span>
            </li>
          ))}
        </ul>

        <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-2 text-[13.5px] font-semibold">
          <span className={`${styles.liveDot} size-[7px] rounded-full bg-[#6FE0BF]`} />
          Labs run on real Zeni screens with a sample company
        </span>
      </div>
    </div>
  );
}

const FEATURES = [
  { title: "Readings", detail: "How the AI does the work", Icon: BookOpen },
  { title: "Narrated videos", detail: "Walkthroughs of each screen", Icon: Play },
  { title: "Hands-on labs", detail: "Review, recode, approve", Icon: Check },
  { title: "Final exam", detail: "Earn your certificate", Icon: Award },
];

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}
