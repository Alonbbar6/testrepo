import { createClient } from "@/utils/supabase/server";
import { Course, CourseData } from "@/models/Course";

export class CourseService {
  /**
   * Obtiene todos los cursos visibles como objetos Course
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
   * Obtiene todos los cursos (visibles y no visibles) como objetos Course
   */
  static async getAllCourses(): Promise<Course[]> {
    const supabase = await createClient();
    const { data: courseData, error } = await supabase.from("courses").select(`
        *,
        course_settings(*)
      `);

    if (error) {
      throw new Error(`Error fetching courses: ${error.message}`);
    }

    if (!courseData) {
      return [];
    }

    // Filtrar solo los que tienen course_settings
    const validCourses = courseData.filter(
      (course: CourseData) =>
        course.course_settings && course.course_settings.length > 0
    );

    return Course.fromArray(validCourses as CourseData[]);
  }

  /**
   * Obtiene un curso por su ID como objeto Course
   */
  static async getCourseById(id: number): Promise<Course | null> {
    const supabase = await createClient();
    const { data: courseData, error } = await supabase
      .from("courses")
      .select(
        `
        *,
        course_settings(*)
      `
      )
      .eq("id", id)
      .single();

    if (error) {
      throw new Error(`Error fetching course: ${error.message}`);
    }

    if (
      !courseData ||
      !courseData.course_settings ||
      courseData.course_settings.length === 0
    ) {
      return null;
    }

    return new Course(courseData as CourseData);
  }

  /**
   * Obtiene un curso por su slug como objeto Course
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
}
