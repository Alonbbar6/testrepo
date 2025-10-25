import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { CourseService } from "@/services/CourseService";
import Image from "next/image";
import Link from "next/link";
import Card from "@/components/Card";
import Chip from "@/components/Chip";
import { HugeiconsIcon } from "@hugeicons/react";
import { FilterVerticalIcon, Search01Icon } from "@hugeicons/core-free-icons";

export default async function ProfilePage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/login");
  }

  try {
    const courses = await CourseService.getVisibleCourses();

    return (
      <div>
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-xl font-semibold mb-4">Available Courses</h2>
          <div className="flex items-center mb-4">
            <div className="flex">
              <input
                type="text"
                placeholder="Search courses..."
                className="rounded-l-lg rounded-r-none"
              />
              <button className="p-2 bg-blue-600 text-white border border-blue-600 rounded-r-lg hover:bg-blue-700">
                <HugeiconsIcon icon={Search01Icon} />
              </button>
            </div>
            <button className="p-2 border border-primary text-primary rounded-lg ml-2 hover:bg-primary hover:text-white">
              <HugeiconsIcon icon={FilterVerticalIcon} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id}>
              <Image
                src={"https://placehold.co/600x400.png"}
                alt={course.name}
                width={600}
                height={400}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">{course.name}</h3>

              <div className="flex flex-wrap gap-0.5 mb-4">
                {course.settings.tags.map((tag) => (
                  <Chip key={tag} className="mr-2">
                    {tag}
                  </Chip>
                ))}
              </div>
              <p className="text-gray-600 mb-4">{course.shortDescription}</p>
              <Link
                href={course.url}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors inline-block text-center"
              >
                View Course
              </Link>
            </Card>
          ))}
        </div>
      </div>
    );
  } catch (err) {
    console.error("Error loading courses:", err);
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <p className="text-red-600">
          Error loading courses. Please try again later.
        </p>
      </div>
    );
  }
}
