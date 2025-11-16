"use server";

import { CourseService } from "@/services/CourseService";

export async function markDone(
  userId: string,
  courseId: number,
  moduleId: number,
  contentId: number
): Promise<boolean> {
  const contentType = "lecture";
  const data = await CourseService.markModuleAsDone(userId, courseId, moduleId, contentType);
  // TODO: handle response data if needed
  return true;
}
