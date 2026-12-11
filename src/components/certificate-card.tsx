import Image from "next/image";
import { format } from "date-fns";
import { Check } from "lucide-react";
import { CertificateBadge } from "@/components/certificate-badge";

// Check colours cycle through Zeni's AI purple, gold and green, as on zeni.ai.
const CHECK_COLORS = ["text-[#7135FF]", "text-[#E0A35E]", "text-[#36B37E]"];

export function CertificateCard({
  recipientName,
  courseTitle,
  courseCategory,
  issuedAt,
  certNumber,
  publicId,
  highlights = [],
}: {
  recipientName: string;
  courseTitle: string;
  courseCategory: string;
  issuedAt: Date;
  certNumber: string;
  publicId?: string;
  highlights?: string[];
}) {
  return (
    <>
      {/* Prints on one landscape Letter page. Rendered with the card so the
          rule only applies on pages that show a certificate. */}
      <style>
        {"@page { size: letter landscape; margin: 0.4in; } @media print { .certificate-card { break-inside: avoid; } }"}
      </style>
      <div className="certificate-card grid w-full overflow-hidden rounded-2xl border border-[#E9F0F0] bg-[#FAFAFA] text-[#162324] shadow-lg md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        {/* Dark brand panel with the badge */}
        <div
          className="relative flex items-center justify-center overflow-hidden px-8 py-12"
          style={{
            backgroundImage:
              "linear-gradient(180deg, #162324 0%, #1D3032 45%, #204A58 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(151,195,185,0.16) 1px, transparent 1.2px)",
              backgroundSize: "22px 22px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[480px] -translate-x-1/2 -translate-y-1/2"
            style={{
              background:
                "radial-gradient(closest-side, rgba(143,227,200,0.14), rgba(0,0,0,0))",
            }}
          />
          <div className="relative drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]">
            <CertificateBadge
              title={courseCategory}
              year={issuedAt.getFullYear()}
              scale={0.85}
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-8 p-8 sm:p-10 md:p-12">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/zeni-logo.svg"
              alt="Zeni"
              width={88}
              height={20}
            />
            <span className="border-l border-[#D4DCDD] pl-3 text-[15px] font-semibold text-[#366170]">
              University
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-4">
            <p className="m-0 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#6E7778]">
              Certificate of completion
            </p>
            <h1 className="m-0 text-[40px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[56px]">
              {recipientName}
            </h1>
            <p className="m-0 text-xl font-medium leading-snug tracking-[-0.015em] text-[#A3ACAD] sm:text-2xl">
              has completed the{" "}
              <span className="text-[#162324]">{courseTitle}.</span>
            </p>
            {highlights.length > 0 && (
              <ul className="m-0 mt-2 flex list-none flex-col gap-2.5 p-0 text-[15px] font-medium text-[#4B5253]">
                {highlights.map((h, i) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <Check
                      className={`size-4 shrink-0 ${CHECK_COLORS[i % CHECK_COLORS.length]}`}
                      strokeWidth={2.5}
                    />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[#E9F0F0] pt-5 sm:grid-cols-3">
            <Meta label="Issued" value={format(issuedAt, "MMM d, yyyy")} />
            <Meta label="Credential ID" value={certNumber} />
            <div className="flex min-w-0 flex-col gap-1.5">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#6E7778]">
                Verify
              </span>
              {publicId ? (
                <a
                  href={`/certificates/verify/${publicId}`}
                  className="truncate text-base font-semibold text-[#366170] hover:underline"
                >
                  university.zeni.ai
                </a>
              ) : (
                <span className="truncate text-base font-semibold text-[#366170]">
                  university.zeni.ai
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#6E7778]">
        {label}
      </span>
      <span className="truncate text-base font-semibold">{value}</span>
    </div>
  );
}
