import { createClient } from "@/utils/supabase/server";
import { Content, ContentData, Course, CourseData } from "@/models/Course";

export class CourseService {
  /**
   * Get all visible courses as Course objects
   */
  static async getVisibleCourses(): Promise<Course[]> {
    const supabase = await createClient();
    const { data: courseData, error } = await supabase
      .from("courses")
      .select(
        `
        *,
        course_settings!inner(*)
      `
      )
      .eq("course_settings.visible", true);

    if (error) {
      throw new Error(`Error fetching courses: ${error.message}`);
    }

    if (!courseData) {
      console.log("No visible courses found.");
      return [];
    }

    // Transformar los datos JSON a objetos Course
    return Course.fromArray(courseData as CourseData[]);
  }

  /**
   * Get a course by its slug as a Course object
   */
  static async getCourseBySlug(slug: string): Promise<Course | null> {
    const supabase = await createClient();
    const { data: courseData, error } = await supabase
      .from("courses")
      .select(
        `
        *,
        course_settings!inner(*),
        modules(*)
      `
      )
      .eq("course_settings.slug_url", slug)
      .single();

    if (error) {
      throw new Error(`Error fetching course: ${error.message}`);
    }

    if (!courseData) {
      return null;
    }

    return new Course(courseData as CourseData);
  }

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

    console.log("Enrollment check data:", { data, userId, courseId });
    if (error) {
      console.error("Error checking enrollment:", {
        message: error.message,
        userId,
        courseId,
      });
      return false;
    }

    return !!data;
  }

  static async enrollUserInCourse(
    userId: string,
    courseId: number
  ): Promise<void> {
    const supabase = await createClient();
    const isEnrolled = await this.checkEnrollment(userId, courseId);

    if (isEnrolled) {
      console.log("User is already enrolled:", { userId, courseId });
      return;
    }

    const { data, error } = await supabase.from("enrollments").insert([
      {
        user_id: userId,
        course_id: courseId,
      },
    ]);

    if (error) {
      throw new Error(`Error enrolling user in course: ${error.message}`);
    }

    console.log("User enrolled successfully:", data);
  }

  static async getModuleContent(moduleId: string): Promise<Content[] | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("content")
      .select("*")
      .eq("module_id", moduleId);

    if (error) {
      throw new Error(`Error fetching module content: ${error.message}`);
    }

    if (!data) {
      console.log("No module content found.");
      return null;
    }

    return Content.fromArray(data as ContentData[]);
  }
}
