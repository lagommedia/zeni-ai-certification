"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ALLOWED_GOOGLE_DOMAIN } from "@/lib/google-auth";

async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "ADMIN") throw new Error("Admin access required");
  return user;
}

async function readCourseIds(formData: FormData) {
  const requested = formData.getAll("courseId").map(String);
  const courses = await prisma.course.findMany({ where: { id: { in: requested } }, select: { id: true } });
  return courses.map((c) => c.id);
}

async function requireExternalUser(userId: string) {
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target?.isExternal) throw new Error("Not an outside user");
  return target;
}

export async function addExternalUserAction(formData: FormData): Promise<{ error: string | null }> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!name) return { error: "Enter their name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email address." };
  if (email.endsWith(`@${ALLOWED_GOOGLE_DOMAIN}`)) {
    return { error: `@${ALLOWED_GOOGLE_DOMAIN} people don't need adding — they can sign in on their own.` };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return {
      error: existing.accessRevokedAt
        ? "This person was removed earlier — use Restore access in the list."
        : "Someone with this email already exists.",
    };
  }

  const courseIds = await readCourseIds(formData);
  await prisma.user.create({
    data: {
      name,
      email,
      isExternal: true,
      courseAccess: { create: courseIds.map((courseId) => ({ courseId })) },
    },
  });

  revalidatePath("/settings");
  revalidatePath("/analytics");
  return { error: null };
}

export async function setExternalCoursesAction(formData: FormData) {
  await requireAdmin();
  const userId = String(formData.get("userId") ?? "");
  await requireExternalUser(userId);
  const courseIds = await readCourseIds(formData);

  await prisma.$transaction([
    prisma.courseAccess.deleteMany({ where: { userId, courseId: { notIn: courseIds } } }),
    prisma.courseAccess.createMany({
      data: courseIds.map((courseId) => ({ userId, courseId })),
      skipDuplicates: true,
    }),
  ]);

  revalidatePath("/settings");
}

export async function setExternalAccessAction(formData: FormData) {
  await requireAdmin();
  const userId = String(formData.get("userId") ?? "");
  await requireExternalUser(userId);
  const remove = formData.get("remove") === "true";

  await prisma.user.update({
    where: { id: userId },
    data: { accessRevokedAt: remove ? new Date() : null },
  });

  revalidatePath("/settings");
}
