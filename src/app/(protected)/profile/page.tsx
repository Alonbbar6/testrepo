import { redirect } from "next/navigation";

import { createClient } from "@/utils/supabase/server";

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
      <h1>Profile</h1>
      <p>Welcome {data.user.user_metadata.display_name || "there"}</p>
      <form className="flex flex-col gap-4 max-w-md items-center mt-4">
        <label htmlFor="name">Display Name:</label>
        
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          defaultValue={data.user.user_metadata.display_name || ""}
          className="border-2 border-gray-300 p-2 rounded-md text-black"
        />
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
        <button
          formAction={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 mt-4"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
}
