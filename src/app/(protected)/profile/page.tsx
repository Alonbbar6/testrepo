import { redirect } from "next/navigation";

import { createClient } from "@/utils/supabase/server";
// import Image from "next/image";
// import AvatarProfile from "@/components/profile/AvatarProfile";

const handleSubmit = async (formData: FormData) => {
  "use server";
  const supabase = await createClient();
  const name = formData.get("name")?.toString();

  const { error } = await supabase.auth.updateUser({
    data: { display_name: name || "" },
  });

  if (error) {
    console.error("Error updating user:", error);
  }
};
export default async function ProfilePage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/login");
  }

  return (
    <div>
      <div className="flex flex-row justify-between items-center">
        <h2 className="text-xl font-semibold mb-4">My Profile</h2>
      </div>

      {/* Profile Form */}
      <form
        className="flex flex-col gap-4 max-w-lg items-center mt-4"
        action={handleSubmit}
      >
        {/* <AvatarProfile avatar_url={data.user.user_metadata.avatar_url} /> */}

        <div className="w-full flex flex-col gap-2">
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="name">Display Name:</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              defaultValue={data.user.user_metadata.display_name || ""}
              className="border-2 border-gray-300 p-2 rounded-md text-black"
            />
          </div>

          <div className="w-full flex flex-col gap-2">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={data.user.email || ""}
              disabled
              className="border-2 border-gray-300 p-2 rounded-md text-black"
            />
          </div>
          <button
            formAction={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 mt-4"
          >
            Update Profile
          </button>
        </div>
      </form>

      {/* Certification Section */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">My Certifications</h2>
        <ul className="list-disc list-inside">
          <li>Certification 1</li>
          <li>Certification 2</li>
          <li>Certification 3</li>
        </ul>
      </div>
    </div>
  );
}
