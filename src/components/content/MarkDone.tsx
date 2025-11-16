"use client";

import React from "react";
import Button from "../Button";
import { markDone } from "./markdone";

export default function MarkDone({
  userId,
  courseId,
  moduleId,
  contentId,
}: {
  userId: string;
  courseId: number;
  moduleId: number;
  contentId: number;
}) {
  return (
    <Button
      onClick={async () => {
        await markDone(userId, courseId, moduleId, contentId);
      }}
    >
      Mark as Done
    </Button>
  );
}
