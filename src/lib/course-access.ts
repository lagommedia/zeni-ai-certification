import "server-only";
import { prisma } from "@/lib/prisma";

// Employees can open any course. External users only the published courses
// an admin has granted them.

export async function hasCourseAccess(userId: string, courseId: string): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { isExternal: true, accessRevokedAt: true },
  });
  if (!user || user.accessRevokedAt) return false;
  if (!user.isExternal) return true;

  const grant = await prisma.courseAccess.findUnique({
    where: { userId_courseId: { userId, courseId } },
    select: { course: { select: { published: true } } },
  });
  return grant?.course.published ?? false;
}

export async function assertCourseAccess(userId: string, courseId: string) {
  if (!(await hasCourseAccess(userId, courseId))) {
    throw new Error("You don't have access to this course.");
  }
}

/** Narrows the course catalog to what this user may see. */
export function visibleCoursesWhere(user: { id: string; isExternal: boolean }) {
  return user.isExternal
    ? { published: true, access: { some: { userId: user.id } } }
    : { published: true };
}
