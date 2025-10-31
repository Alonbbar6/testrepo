import { redirect, notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { CourseService } from "@/services/CourseService";
import Link from "next/link";

interface CoursePageProps {
  params: {
    id: string;
    slug: string;
  };
}

export default async function ModulePage({ params }: CoursePageProps) {
  const supabase = await createClient();
  const { id: moduleId, slug } = await params;

  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/login");
  }

  try {
    const course = await CourseService.getCourseBySlug(slug);

    if (!course) {
      notFound();
    }

    const isEnrolled = await CourseService.checkEnrollment(
      data.user.id,
      course.id
    );

    if (!isEnrolled) {
      redirect(`/courses/${slug}`);
    }

    const content = await CourseService.getModuleContent(moduleId);

    if (!content) {
      notFound();
    }

    return (
      <>
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 space-y-3">
              <h1 className="text-3xl font-bold">
                {course.name} - Module {moduleId}
              </h1>
              {content.map((item) => (
                <div key={item.id} className="mb-6">
                  <h2 className="text-2xl font-semibold mb-2">{item.name}</h2>
                  <p className="text-gray-700">{item.type.toWellFormed()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  } catch (err) {
    console.error("Error loading course:", err);
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-4">Error Loading Course</h1>
        <p className="text-gray-600 mb-6">
          There was an error loading the course. Please try again later.
        </p>
        <Link
          href="/courses"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Back to Courses
        </Link>
      </div>
    );
  }
}

// Generar metadata dinámica
export async function generateMetadata({ params }: CoursePageProps) {
  const { slug } = await params;
  try {
    const course = await CourseService.getCourseBySlug(slug);

    if (!course) {
      return {
        title: "Course Not Found",
      };
    }

    return {
      title: `${course.name} - LMS`,
      description: course.description,
    };
  } catch {
    return {
      title: "Course - LMS",
    };
  }
}
