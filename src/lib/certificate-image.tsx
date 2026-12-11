import "server-only";
import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";
import { CertificateBadge } from "@/components/certificate-badge";

const WIDTH = 900;
const HEIGHT = 600;

let fontsPromise: Promise<{ regular: Buffer; medium: Buffer; semibold: Buffer; bold: Buffer }> | null = null;
let logosPromise: Promise<{ light: string; dark: string }> | null = null;

function loadFonts() {
  if (!fontsPromise) {
    const dir = path.join(process.cwd(), "src/fonts");
    fontsPromise = Promise.all([
      readFile(path.join(dir, "Manrope-Regular.ttf")),
      readFile(path.join(dir, "Manrope-Medium.ttf")),
      readFile(path.join(dir, "Manrope-SemiBold.ttf")),
      readFile(path.join(dir, "Manrope-Bold.ttf")),
    ]).then(([regular, medium, semibold, bold]) => ({ regular, medium, semibold, bold }));
  }
  return fontsPromise;
}

/** Zeni wordmark logos as data URIs (Satori can't fetch local files by path).
 *  `light` is for light backgrounds, `dark` for dark ones. */
export function loadZeniLogos() {
  if (!logosPromise) {
    const dir = path.join(process.cwd(), "public/brand");
    const toUri = (b: Buffer) => `data:image/svg+xml;base64,${b.toString("base64")}`;
    logosPromise = Promise.all([
      readFile(path.join(dir, "zeni-logo.svg")),
      readFile(path.join(dir, "zeni-logo-dark-bg.svg")),
    ]).then(([light, dark]) => ({ light: toUri(light), dark: toUri(dark) }));
  }
  return logosPromise;
}

/** Manrope at the weights the certificate images use, in next/og's font format. */
export async function certificateImageFonts() {
  const f = await loadFonts();
  return [
    { name: "Manrope", data: f.regular, weight: 400 as const, style: "normal" as const },
    { name: "Manrope", data: f.medium, weight: 500 as const, style: "normal" as const },
    { name: "Manrope", data: f.semibold, weight: 600 as const, style: "normal" as const },
    { name: "Manrope", data: f.bold, weight: 700 as const, style: "normal" as const },
  ];
}

export const DARK_PANEL_BACKGROUND = "linear-gradient(180deg, #162324 0%, #1D3032 45%, #204A58 100%)";

export type CertificateImageInput = {
  recipientName: string;
  courseTitle: string;
  courseCategory: string;
  certNumber: string;
  issuedAt: Date;
};

/** Renders the full certificate as a PNG, server-side — for contexts with no
 *  browser DOM to screenshot (e.g. the Slack celebration post). Mirrors
 *  CertificateCard's design in Satori-safe CSS, sharing the same badge. */
export async function renderCertificateImage({
  recipientName,
  courseTitle,
  courseCategory,
  certNumber,
  issuedAt,
}: CertificateImageInput): Promise<Buffer> {
  const [fonts, logos] = await Promise.all([certificateImageFonts(), loadZeniLogos()]);

  const dateStr = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(
    issuedAt
  );

  const label = { display: "flex", fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#6E7778" } as const;

  const response = new ImageResponse(
    (
      <div
        style={{
          width: WIDTH,
          height: HEIGHT,
          display: "flex",
          backgroundColor: "#FAFAFA",
          fontFamily: "Manrope",
          color: "#162324",
        }}
      >
        <div
          style={{
            width: 340,
            height: HEIGHT,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundImage: DARK_PANEL_BACKGROUND,
          }}
        >
          <CertificateBadge title={courseCategory} year={issuedAt.getFullYear()} scale={0.9} />
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "44px 48px 40px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> only */}
            <img src={logos.light} width={88} height={20} alt="" />
            <div
              style={{
                display: "flex",
                marginLeft: 12,
                paddingLeft: 12,
                borderLeft: "1px solid #D4DCDD",
                fontSize: 15,
                fontWeight: 600,
                color: "#366170",
              }}
            >
              University
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ ...label, textTransform: "uppercase" }}>Certificate of completion</div>
            <div
              style={{
                display: "flex",
                marginTop: 14,
                fontSize: 46,
                lineHeight: 1.05,
                fontWeight: 600,
                letterSpacing: -2,
              }}
            >
              {recipientName}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                marginTop: 14,
                fontSize: 22,
                lineHeight: 1.3,
                fontWeight: 500,
                color: "#A3ACAD",
              }}
            >
              <span>has completed the&nbsp;</span>
              <span style={{ color: "#162324" }}>{courseTitle}.</span>
            </div>
          </div>

          <div style={{ display: "flex", borderTop: "1px solid #E9F0F0", paddingTop: 16 }}>
            {[
              ["ISSUED", dateStr],
              ["CREDENTIAL ID", certNumber],
              ["VERIFY", "university.zeni.ai"],
            ].map(([k, v]) => (
              <div key={k} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={label}>{k}</div>
                <div
                  style={{
                    display: "flex",
                    marginTop: 6,
                    fontSize: 15,
                    fontWeight: 600,
                    color: k === "VERIFY" ? "#366170" : "#162324",
                  }}
                >
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts }
  );

  return Buffer.from(await response.arrayBuffer());
}
