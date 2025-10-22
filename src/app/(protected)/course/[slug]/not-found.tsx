import Layout from "@/components/layout/Layout";
import Link from "next/link";

export default function NotFound() {
  return (
    <Layout>
      <div className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Course Not Found
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          The course you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <div className="space-x-4">
          <Link
            href="/courses"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
          >
            Browse All Courses
          </Link>
          <Link
            href="/dashboard"
            className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors inline-block"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </Layout>
  );
}
