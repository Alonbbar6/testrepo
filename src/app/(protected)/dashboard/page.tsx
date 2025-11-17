import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import ProgressBar from "@/components/ProgressBar";
import { getCourseProgressPercentage } from "@/utils/progress";
import { AcademicCapIcon, ClipboardIcon, ClockIcon } from "@heroicons/react/24/outline";
import { Globe, Wrench, Trophy } from 'lucide-react';



export default async function DashboardPage() {
  // Temporarily bypass authentication
  // const supabase = await createClient();
  // const { data, error } = await supabase.auth.getUser();
  // if (error || !data?.user) {
  //   redirect("/login");
  // }

  // const userId = data.user.id;

  // Use a dummy user ID for development
  const userId = "00000000-0000-0000-0000-000000000000";

  const progress = await getCourseProgressPercentage(userId);


  const stats = [
    // NOTE: fetch the stats data dynamically too!
    { title: "Modules Completed", value: "1", icon: AcademicCapIcon },
    { title: "Quizzes Completed", value: "0", icon: ClipboardIcon },
    { title: "Total Study Time", value: "2h 15m", icon: ClockIcon },
  ];

  const achievements = [
    {
      title: "Completed Module 1",
      desc: "Awarded for completing the AI Landscape module.",
      Icon: Globe
    },
    {
      title: "Completed Module 2",
      desc: "Awarded for completing the AI Tools module.",
      Icon: Wrench
    },
    {
      title: "Completed Module 3",
      desc: "Certificate of attendance for the Workshop.",
      Icon: Trophy
    },
  ];

  return (


    <main className="min-h-screen bg-gray-50 text-gray-900">


      <section className="p-8 max-w-6xl mx-auto space-y-10">

        <h1 className="text-4xl font-bold tracking-tight text-gray-800">Dashboard</h1>

        {/* Progress Section */}
        <div className="bg-gradient-to-r from-blue-100 to-blue-50 p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">Course Progress</h2>
          <ProgressBar value={progress} />
          <p className="text-gray-600 mt-2">{progress}% complete</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition-shadow duration-300 flex items-center gap-4"
            >
              <stat.icon className="w-10 h-10 text-blue-600" />
              <div>
                <h2 className="text-xl font-semibold">{stat.title}</h2>
                <p className="text-3xl font-bold text-blue-600">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Achievements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((ach, index) => {
              const IconComponent = ach.Icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
                >

                  <div
                    className="w-20 h-20 mb-4 flex items-center justify-center rounded-full bg-indigo-100 text-blue-600"
                  >
                    <IconComponent size={48} strokeWidth={2} />
                  </div>

                  <h3 className="font-semibold text-lg mb-1">{ach.title}</h3>
                  <p className="text-gray-500 text-sm">{ach.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
