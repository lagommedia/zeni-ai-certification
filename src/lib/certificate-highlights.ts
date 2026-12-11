import "server-only";
import { prisma } from "@/lib/prisma";

/**
 * The checklist printed on a certificate, built from what the course actually
 * contains, so a course without labs or a final exam never claims one.
 */
export async function getCertificateHighlights(courseId: string): Promise<string[]> {
  const [moduleCount, labCount, finalExam] = await Promise.all([
    prisma.module.count({ where: { courseId } }),
    prisma.contentBlock.count({ where: { type: "LAB", module: { courseId } } }),
    prisma.quiz.findUnique({ where: { courseId }, select: { id: true } }),
  ]);

  const highlights: string[] = [];
  if (moduleCount > 0) {
    highlights.push(`${moduleCount} ${moduleCount === 1 ? "module" : "modules"} completed`);
  }
  if (labCount > 0) highlights.push("Hands-on labs in real Zeni screens");
  if (finalExam) highlights.push("Final exam passed");
  return highlights;
}
