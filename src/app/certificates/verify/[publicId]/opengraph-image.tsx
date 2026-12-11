import { ImageResponse } from "next/og";
import { prisma } from "@/lib/prisma";
import { CertificateBadge } from "@/components/certificate-badge";
import { DARK_PANEL_BACKGROUND, certificateImageFonts, loadZeniLogos } from "@/lib/certificate-image";

export const alt = "Zeni University certificate";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview (LinkedIn, Slack, iMessage…) for a shared verify link:
 *  the certificate's badge beside the recipient's name and course. */
export default async function Image({ params }: { params: Promise<{ publicId: string }> }) {
  const { publicId } = await params;

  const certificate = await prisma.certificate.findUnique({
    where: { publicId },
    select: {
      issuedAt: true,
      user: { select: { name: true } },
      course: { select: { title: true, category: true } },
    },
  });

  const [fonts, logos] = await Promise.all([certificateImageFonts(), loadZeniLogos()]);

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", backgroundColor: "#FAFAFA", fontFamily: "Manrope" }}>
        <div
          style={{
            width: 500,
            height: 630,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundImage: DARK_PANEL_BACKGROUND,
          }}
        >
          {certificate ? (
            <CertificateBadge
              title={certificate.course.category}
              year={certificate.issuedAt.getFullYear()}
              scale={1.3}
            />
          ) : (
            <img src={logos.dark} width={260} height={59} alt="" />
          )}
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 64px",
            color: "#162324",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={logos.light} width={110} height={25} alt="" />
            <div
              style={{
                display: "flex",
                marginLeft: 14,
                paddingLeft: 14,
                borderLeft: "1px solid #D4DCDD",
                fontSize: 20,
                fontWeight: 600,
                color: "#366170",
              }}
            >
              University
            </div>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 48,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1.2,
              color: "#6E7778",
            }}
          >
            {certificate ? "CERTIFICATE OF COMPLETION" : "CERTIFICATE NOT FOUND"}
          </div>
          {certificate && (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  marginTop: 16,
                  fontSize: 60,
                  lineHeight: 1.05,
                  fontWeight: 600,
                  letterSpacing: -2.6,
                }}
              >
                {certificate.user.name}
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  marginTop: 18,
                  fontSize: 28,
                  lineHeight: 1.3,
                  fontWeight: 500,
                  color: "#A3ACAD",
                }}
              >
                <span>has completed the&nbsp;</span>
                <span style={{ color: "#162324" }}>{certificate.course.title}.</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginTop: 36,
                  alignSelf: "flex-start",
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: "#E8F5EE",
                  color: "#1B806A",
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" style={{ marginRight: 8 }}>
                  <path d="M20 6 9 17l-5-5" fill="none" stroke="#1B806A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Verified at university.zeni.ai
              </div>
            </div>
          )}
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
