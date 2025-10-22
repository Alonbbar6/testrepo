import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Layout from "@/components/layout/Layout";
import { CourseService } from "@/services/CourseService";
import Image from "next/image";
import Link from "next/link";

export default async function ProfilePage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/login");
  }

  try {
    const courses = await CourseService.getVisibleCourses();

    return (
      <Layout>
        <div>
          <h2 className="text-xl font-semibold mb-4">Available Courses</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <Image
                  src={"https://placehold.co/600x400.png"}
                  alt={course.name}
                  width={600}
                  height={400}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="text-lg font-semibold mb-2">{course.name}</h3>

                <div className="flex justify-between items-center mb-4">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      course.isFree
                        ? "bg-green-100 text-green-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {course.price}
                  </span>
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      course.isStarted
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {course.isStarted
                      ? "Started"
                      : `Starts ${course.startDate}`}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{course.description}</p>

                <Link
                  href={course.url}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors inline-block text-center"
                >
                  View Course
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    );
  } catch (err) {
    console.error("Error loading courses:", err);
    return (
      <Layout>
        <div>
          <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
          <p className="text-red-600">
            Error loading courses. Please try again later.
          </p>
        </div>
      </Layout>
    );
  }
}
