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

export default async function CoursePage({ params }: CoursePageProps) {
  const supabase = await createClient();
  const { slug } = await params;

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
                      : `/courses/${slug}/enroll?courseId=${
                          course.id
                        }&courseName=${encodeURIComponent(course.name)}`
                  }
                  className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {isEnrolled ? (
                    <>
                      <HugeiconsIcon
                        icon={ArrowRight02Icon}
                        className="inline mr-2"
                      />
                      Continue Module 1
                    </>
                  ) : (
                    <>
                      <HugeiconsIcon
                        icon={LoginSquare01Icon}
                        className="inline mr-2"
                      />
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

        {/* Course Details  */}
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
                      <p className="text-sm text-gray-500">
                        Lessons: X | Duration: XX mins
                      </p>
                      <button
                        disabled={!isEnrolled || module.index > 1}
                        className="mt-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-200 disabled:text-foreground transition-colors"
                      >
                        {!isEnrolled || module.index > 1 ? (
                          <div className="flex items-center gap-1">
                            <HugeiconsIcon icon={SquareLock01Icon} size={20} />
                            Locked
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <HugeiconsIcon icon={ArrowRight02Icon} />
                            Continue
                          </div>
                        )}
                      </button>
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Course Info */}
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
                <div className="flex justify-between">
                  <span className="text-gray-600">Created:</span>
                  <span className="font-medium">
                    {course.createdAt.toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span
                    className={`font-medium ${
                      course.isStarted ? "text-green-600" : "text-yellow-600"
                    }`}
                  >
                    {course.isStarted ? "Active" : "Coming Soon"}
                  </span>
                </div>
              </div>
            </Card>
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
