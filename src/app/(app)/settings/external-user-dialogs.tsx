"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { addExternalUserAction, setExternalCoursesAction } from "./external-users-actions";

type CourseOption = { id: string; title: string; published: boolean };

function CourseCheckboxes({ courses, selected }: { courses: CourseOption[]; selected: string[] }) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-sm font-medium">Courses they can see</legend>
      <div className="flex max-h-56 flex-col gap-2 overflow-y-auto rounded-lg border p-3">
        {courses.map((course) => (
          <label key={course.id} className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              name="courseId"
              value={course.id}
              defaultChecked={selected.includes(course.id)}
              className="mt-0.5 size-4 accent-sapphire"
            />
            <span>
              {course.title}
              {!course.published && (
                <span className="text-muted-foreground"> — unpublished, hidden until you publish it</span>
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function AddExternalUserDialog({ courses }: { courses: CourseOption[] }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // onSubmit rather than form `action`, so a validation error doesn't clear
  // what was typed.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await addExternalUserAction(formData);
      setError(result.error);
      if (!result.error) setOpen(false);
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setError(null);
      }}
    >
      <DialogTrigger render={<Button size="sm" variant="outline" />}>
        <Plus className="size-4" />
        Add user
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add an outside user</DialogTitle>
          <DialogDescription>
            For people without a zeni.ai address. They sign in with Google using the email you enter here.
            No invite is sent, so share the app link with them.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="external-name">Name</Label>
            <Input id="external-name" name="name" required placeholder="Jordan Lee" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="external-email">Google account email</Label>
            <Input id="external-email" name="email" type="email" required placeholder="jordan@partner.com" />
          </div>
          <CourseCheckboxes courses={courses} selected={[]} />
          {error && <p className="text-sm text-destructive">{error}</p>}
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Adding…" : "Add user"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EditCoursesDialog({
  userId,
  name,
  courses,
  selected,
}: {
  userId: string;
  name: string;
  courses: CourseOption[];
  selected: string[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" variant="ghost" />}>Edit courses</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Courses for {name}</DialogTitle>
          <DialogDescription>Unticking a course hides it from them; their progress is kept.</DialogDescription>
        </DialogHeader>
        <form
          action={async (formData) => {
            await setExternalCoursesAction(formData);
            setOpen(false);
          }}
          className="flex flex-col gap-4"
        >
          <input type="hidden" name="userId" value={userId} />
          <CourseCheckboxes courses={courses} selected={selected} />
          <DialogFooter>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
