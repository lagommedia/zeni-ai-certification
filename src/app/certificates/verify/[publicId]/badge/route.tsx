import { ImageResponse } from "next/og";
import { prisma } from "@/lib/prisma";
import { CertificateBadge } from "@/components/certificate-badge";
import { DARK_PANEL_BACKGROUND, certificateImageFonts } from "@/lib/certificate-image";

const SIZE = 1200;

/**
 * The certificate's badge on its own, as a square PNG — what "Add to LinkedIn"
 * downloads for the learner to attach under Media. Public like the rest of
 * /certificates/verify: it shows only the course category and year, keyed by
 * the certificate's opaque publicId.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ publicId: string }> }) {
  const { publicId } = await params;

  const certificate = await prisma.certificate.findUnique({
    where: { publicId },
    select: { issuedAt: true, course: { select: { category: true } } },
  });
  if (!certificate) return new Response("Not found", { status: 404 });

  const fonts = await certificateImageFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: SIZE,
          height: SIZE,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: DARK_PANEL_BACKGROUND,
          fontFamily: "Manrope",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 100,
            top: 100,
            width: 1000,
            height: 1000,
            display: "flex",
            backgroundImage: "radial-gradient(closest-side, rgba(143,227,200,0.16), rgba(0,0,0,0))",
          }}
        />
        <CertificateBadge
          title={certificate.course.category}
          year={certificate.issuedAt.getFullYear()}
          scale={2.4}
        />
      </div>
    ),
    {
      width: SIZE,
      height: SIZE,
      fonts,
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    }
  );
}
