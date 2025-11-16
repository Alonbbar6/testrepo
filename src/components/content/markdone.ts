"use server";

import { CourseService } from "@/services/CourseService";

export async function markDone(
  userId: string,
  courseId: number,
  moduleId: number,
  contentId: number,
  contentType?: string
): Promise<boolean> {
  const data = await CourseService.markModuleAsDone(
    userId,
    courseId,
    moduleId,
    contentId,
    contentType || "lecture"
  );
  // TODO: handle response data if needed
  return true;
}
