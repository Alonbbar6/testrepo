import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { CourseService } from "@/services/CourseService";
import Button from "@/components/Button";

interface EnrollPageProps {
  params: {
    slug: string;
  };
  searchParams: {
    courseId?: string;
    courseName?: string;
  };
}

export default async function EnrollPage({
  params,
  searchParams,
}: EnrollPageProps) {
  const supabase = await createClient();
  const { slug } = await params;
  const { courseId, courseName } = await searchParams;

  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    redirect("/login");
  }

  // Si no hay courseId, redirect back
  if (!courseId || !courseName) {
    redirect(`/courses/${slug}`);
  }

  const isEnrolled = await CourseService.checkEnrollment(
    data.user.id,
    Number(courseId)
  );

  if (isEnrolled) {
    redirect(`/courses/${slug}`);
  }

  const handleEnrollment = async () => {
    "use server";
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user) {
      redirect("/login");
    }

    // Llamar al servicio para inscribir al usuario en el curso
    await CourseService.enrollUserInCourse(data.user.id, Number(courseId));

    redirect(`/courses/${slug}`);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-4">
          Enroll in {decodeURIComponent(courseName)}
        </h1>

        <div className="border-t pt-6">
          <h3 className="text-lg font-medium mb-4">Enrollment Details</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Course:</span>
              <span className="font-medium">
                {decodeURIComponent(courseName)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Student:</span>
              <span className="font-medium">{data.user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Price:</span>
              <span className="font-medium text-green-600">Free</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <form>
            <Button
              onClick={handleEnrollment}
              className="flex-1 bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Confirm Enrollment
            </Button>
          </form>
          <Link
            href={`/courses/${slug}`}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
