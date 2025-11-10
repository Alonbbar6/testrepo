import { createClient } from "@/utils/supabase/server";
import { MDXRemote } from "next-mdx-remote/rsc";

export default async function ModulePage({
    params,
}: {
    params: { moduleId: string };
}) {
    const { moduleId } = params;

    const supabase = await createClient();

    const { data: fileData, error } = await supabase.storage
        .from("module-content")
        .download(`${moduleId}.mdx`);

    if (error) {
        return <div>Failed to load module: {error.message}</div>;
    }

    const fileText = await fileData.text();

    return (
        <div className="prose max-w-none p-6">
            <MDXRemote source={fileText} />
        </div>
    );
}
