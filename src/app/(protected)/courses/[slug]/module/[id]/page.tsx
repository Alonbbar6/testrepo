import { redirect, notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { CourseService } from "@/services/CourseService";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import Button from "@/components/Button";

interface CoursePageProps {
  params: {
    id: string;
    slug: string;
  };
}

export default async function ModulePage({ params }: CoursePageProps) {
  const supabase = await createClient();

  const { id: moduleId, slug } = params;

  // Auth check
  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/login");
  }

  // const handlerDoneContent = async (moduleId, contentId, courseId, userId) => {
  //   // Logic to mark module as done can be implemented here
  //   // Save module id, course id, user id and content id -> progress table
  // };

  try {
    // Load course
    const course = await CourseService.getCourseBySlug(slug);
    if (!course) notFound();

    // Check enrollment
    const isEnrolled = await CourseService.checkEnrollment(
      data.user.id,
      course.id
    );
    if (!isEnrolled) redirect(`/courses/${slug}`);

    // Load module metadata from DB
    const content = await CourseService.getModuleContent(moduleId);
    if (!content) notFound();

    // Fetch MDX file
    const { data: fileData, error: fileError } = await supabase.storage
      .from("content")
      .download("modules/module-" + moduleId + ".mdx");

    if (fileError || !fileData) {
      console.error("MDX Fetch Error:", fileError);
      notFound();
    }

    const mdxText = await fileData.text();

    return (
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-3">
            <h1 className="text-3xl font-bold">
              {course.name} - Module {moduleId}
            </h1>

            {/* Render DB metadata */}
            {content.map((item) => (
              <div key={item.id} className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">{item.name}</h2>
                <p className="text-gray-700">{item.type.toWellFormed()}</p>
              </div>
            ))}

            {/* Render MDX content */}
            <article className="prose prose-neutral max-w-none">
              <MDXRemote source={mdxText} />
            </article>

            <Button>Mark as Done</Button>
          </div>
        </div>
      </div>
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

export async function generateMetadata({ params }: CoursePageProps) {
  const { slug } = params;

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
