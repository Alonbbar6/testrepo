import { redirect, notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { CourseService } from "@/services/CourseService";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import MarkDone from "@/components/content/MarkDone";

interface ModulePageProps {
  params: {
    id: string;
    slug: string;
  };
  searchParams: {
    lectureSlug?: string;
  };
}

export default async function ModulePage({
  params,
  searchParams,
}: ModulePageProps) {
  const supabase = await createClient();
  const { id: moduleId, slug } = await params;
  let { lectureSlug: lectureSlugParam } = searchParams;

  // Auth check
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData?.user) {
    redirect("/login");
  }

  try {
    // Load course
    const course = await CourseService.getCourseBySlug(slug);
    if (!course) notFound();

    // Check enrollment
    const isEnrolled = await CourseService.checkEnrollment(
      authData.user.id,
      course.id
    );
    if (!isEnrolled) redirect(`/courses/${slug}`);

    const progress = await CourseService.getCompletedProgress(
      authData.user.id,
      course.id,
      Number.parseInt(moduleId)
    );

    // Load all lectures metadata for this module
    const lectures = await CourseService.getModuleContent(
      Number.parseInt(moduleId)
    );

    console.log(lectures);
    if (!lectures || lectures.length === 0) notFound();

    if (!lectureSlugParam) {
      const lastProgress = progress[0];
      const nextLecture = lectures.find(
        (lecture) => !progress.some((p) => p.contentId === lecture.id)
      );
      lectureSlugParam = nextLecture ? nextLecture.lectureSlug : undefined;
    }

    // Fetch MDX content from Supabase Storage
    const { data: fileData, error: fileError } = await supabase.storage
      .from("content")
      .download(`modules/module-${moduleId}/${lectureSlugParam}.mdx`);

    if (fileError || !fileData) {
      console.error("MDX Fetch Error:", fileError);
      notFound();
    }

    const mdxText = await fileData.text();

    return (
      <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-white shadow p-6">
          <h2 className="text-xl font-bold mb-4">Lectures</h2>
          <ul className="space-y-2">
            {lectures.map((lecture) => (
              <li key={lecture.id}>
                <Link
                  href={`/courses/${slug}/module/${moduleId}?lectureSlug=${lecture.lectureSlug}`}
                  className={`block p-2 rounded hover:bg-gray-200 ${
                    lecture.lectureSlug === lectureSlugParam
                      ? "bg-gray-200 font-semibold"
                      : ""
                  } ${
                    progress.some((p) => p.contentId === lecture.id)
                      ? "text-green-600"
                      : ""
                  }`}
                >
                  {progress.some((p) => p.contentId === lecture.id) && "✅ "}
                  {lecture.name}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold mb-6">
            {course.name} - Module {moduleId}
          </h1>

          {/* MDX Content */}
          <article className="prose prose-neutral max-w-none mb-8">
            <MDXRemote source={mdxText} />
          </article>

          <MarkDone
            userId={authData.user.id}
            courseId={course.id}
            moduleId={Number.parseInt(moduleId)}
            contentId={
              lectures.find((l) => l.lectureSlug === lectureSlugParam)?.id!
            }
            contentType={
              lectures.find((l) => l.lectureSlug === lectureSlugParam)?.type
            }
            
          />
        </main>
      </div>
    );
  } catch (err) {
    console.error("Error loading module:", err);
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-4">Error Loading Module</h1>
        <p className="text-gray-600 mb-6">
          There was an error loading the module. Please try again later.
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
