"use server";

import { redirect, notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { CourseService } from "@/services/CourseService";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  LoginSquare01Icon,
  Share01FreeIcons,
  SquareLock01Icon,
} from "@hugeicons/core-free-icons";
import Chip from "@/components/Chip";
import Card from "@/components/Card";
import Link from "next/link";

interface CoursePageProps {
  params: {
    slug: string;
  };
}

/* ✅ Step 1: Move this OUTSIDE of CoursePage */
export async function markAsDoneAction(formData: FormData) {
  "use server";

  const supabase = await createClient();

  const userId = formData.get("userId") as string;
  const courseId = Number(formData.get("courseId"));
  const moduleId = Number(formData.get("moduleId"));

  await CourseService.markModuleAsDone(userId, courseId, moduleId);

  // Redirect or revalidate path if needed
  redirect(`/courses/${courseId}/module/${moduleId}`);
}

/* ✅ Step 2: Your page component */
export default async function CoursePage({ params }: CoursePageProps) {
  const supabase = await createClient();
  const { slug } = params;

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

    return (
      <>
        {/* Course Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 space-y-3">
              <h1 className="text-3xl font-bold">{course.name}</h1>
              <p className="text-gray-600 text-md">{course.description}</p>

              <div className="flex flex-wrap gap-2">
                {course.settings.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href={
                    isEnrolled
                      ? `/courses/${slug}/module/1`
                      : `/courses/${slug}/enroll?courseId=${course.id}&courseName=${encodeURIComponent(course.name)}`
                  }
                  className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {isEnrolled ? (
                    <>
                      <HugeiconsIcon icon={ArrowRight02Icon} className="inline mr-2" />
                      Continue Module 1
                    </>
                  ) : (
                    <>
                      <HugeiconsIcon icon={LoginSquare01Icon} className="inline mr-2" />
                      Enroll Now
                    </>
                  )}
                </Link>

                <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors">
                  <HugeiconsIcon icon={Share01FreeIcons} />
                </button>
              </div>
            </div>

            <div className="md:w-80">
              <Image
                src="https://placehold.co/600x400.png"
                alt={course.name}
                width={600}
                height={400}
                className="rounded-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* Course Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Modules */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Modules</h2>
            <div className="prose max-w-none">
              <ul>
                {course.moduleList.map((module) => (
                  <li key={module.id}>
                    <Card className="p-6 mb-6 space-y-1">
                      <h3 className="text-primary">Module {module.index}</h3>
                      <h2 className="text-lg font-semibold">{module.name}</h2>
                      <p className="text-gray-600">{module.shortDescription}</p>

                      {!isEnrolled || module.index > 1 ? (
                        <button
                          disabled
                          className="mt-2 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg cursor-not-allowed transition-colors"
                        >
                          <div className="flex items-center gap-1">
                            <HugeiconsIcon icon={SquareLock01Icon} size={20} />
                            Locked
                          </div>
                        </button>
                      ) : (
                        <form action={markAsDoneAction}>
                          <input type="hidden" name="userId" value={data.user.id} />
                          <input type="hidden" name="courseId" value={course.id} />
                          <input type="hidden" name="moduleId" value={module.id} />
                          <button
                            type="submit"
                            className="mt-2 inline-flex items-center gap-1 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            <HugeiconsIcon icon={ArrowRight02Icon} />
                            Mark as Done
                          </button>
                        </form>
                      )}
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold mb-4">Course Information</h2>
            <Card>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Start Date:</span>
                  <span className="font-medium">{course.startDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Course ID:</span>
                  <span className="font-medium">{course.id}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </>
    );
  } catch (err) {
    console.error("Error loading course:", err);
    return <p>Error loading course.</p>;
  }
}
