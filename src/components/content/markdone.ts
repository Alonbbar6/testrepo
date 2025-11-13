"use server";

import { CourseService } from "@/services/CourseService";

export async function markDone(
  userId: string,
  courseId: number,
  moduleId: number,
  contentId: number
): Promise<boolean> {
  const data = await CourseService.markModuleAsDone(userId, courseId, moduleId, contentId);
  // TODO: handle response data if needed
  return true;
}
