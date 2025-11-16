"use client";

import Button from "../Button";
import { markDone } from "./markdone";

export default function MarkDone({
  userId,
  courseId,
  moduleId,
  contentId,
  contentType,
}: {
  userId: string;
  courseId: number;
  moduleId: number;
  contentId: number;
  contentType?: string;
}) {
  return (
    <Button
      onClick={async () => {
        const result = await markDone(
          userId,
          courseId,
          moduleId,
          contentId,
          contentType
        );
        // true for success
        console.log("Mark done result:", result);
      }}
    >
      Mark as Done
    </Button>
  );
}
