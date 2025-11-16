import { createClient } from "@/utils/supabase/server";
import {
  Content,
  ContentData,
  Course,
  CourseData,
  Progress,
  ProgressData,
} from "@/models/Course";

export class CourseService {
  // Get all visible courses
  static async getVisibleCourses(): Promise<Course[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("courses")
      .select(`*, course_settings!inner(*)`)
      .eq("course_settings.visible", true);

    if (error) throw new Error(error.message);
    return data ? Course.fromArray(data as CourseData[]) : [];
  }

  // Get a single course by slug
  static async getCourseBySlug(slug: string): Promise<Course | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("courses")
      .select(`*, course_settings!inner(*), modules(*)`)
      .eq("course_settings.slug_url", slug)
      .single();

    if (error) throw new Error(error.message);
    return data ? new Course(data as CourseData) : null;
  }

  // Check enrollment
  static async checkEnrollment(
    userId: string,
    courseId: number
  ): Promise<boolean> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("enrollments")
      .select("*")
      .eq("user_id", userId)
      .eq("course_id", courseId)
      .maybeSingle();

    if (error) {
      console.error("Error checking enrollment:", error.message);
      return false;
    }

    return !!data;
  }

  // Enroll user
  static async enrollUserInCourse(
    userId: string,
    courseId: number
  ): Promise<void> {
    const supabase = await createClient();
    const alreadyEnrolled = await this.checkEnrollment(userId, courseId);
    if (alreadyEnrolled) return;

    const { error } = await supabase
      .from("enrollments")
      .insert([{ user_id: userId, course_id: courseId }]);

    if (error) throw new Error(`Error enrolling: ${error.message}`);
  }

  // Get module content
  static async getModuleContent(moduleId: number): Promise<Content[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("content")
      .select("*")
      .eq("module_id", moduleId)
      .order("index", { ascending: true });

    if (error) throw new Error(error.message);
    return Content.fromArray(data as ContentData[]);
  }

  // Mark module as done
  static async markModuleAsDone(
    userId: string,
    courseId: number,
    moduleId: number,
    contentId: number,
    contentType: string
  ) {
    const supabase = await createClient();

    const { data, error } = await supabase.from("progress").insert({
      user_id: userId,
      course_id: courseId,
      module_id: moduleId,
      content_id: contentId,
      type: contentType,
    });

    if (error)
      throw new Error(`Error marking module as done: ${error.message}`);

    return data;
  }

  // Get completed modules for progress tracking
  static async getCompletedProgress(
    userId: string,
    courseId: number,
    moduleId: number
  ): Promise<Progress[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("progress")
      .select("*")
      .eq("user_id", userId)
      .eq("course_id", courseId)
      .eq("module_id", moduleId)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return Progress.fromArray(data as ProgressData[]);
  }

  static async getOverallCourseProgress(
    userId: string,
    courseId: number
  ): Promise<number> {
    const supabase = await createClient();

    const { data: allContent, error: contentError } = await supabase
      .from("content")
      .select("id, module_id(course_id)")
      .eq("module_id.course_id", courseId);

    if (contentError) throw new Error(contentError.message);

    const totalContentCount = allContent ? allContent.length : 0;

    const { data: completedProgress, error: progressError } = await supabase
      .from("progress")
      .select("content_id")
      .eq("user_id", userId)
      .eq("course_id", courseId);

    if (progressError) throw new Error(progressError.message);

    const completedContentCount = completedProgress
      ? completedProgress.length
      : 0;

    if (totalContentCount === 0) {
      return 0;
    }

    const progressPercentage = Math.round(
      (completedContentCount / totalContentCount) * 100
    );

    return progressPercentage;
  }
}
