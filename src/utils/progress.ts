import { CourseService } from "@/services/CourseService";
import { createClient } from "./supabase/server";

export async function getCourseProgressPercentage(userId: string): Promise<number> {

    const PRIMARY_COURSE_ID = 1;
    try {
        const percentage = await CourseService.getOverallCourseProgress(userId, PRIMARY_COURSE_ID);
        return percentage;
    } catch (error) {
        console.error("Failed to fetch course progress:", error);
        return 0;
    }
}

