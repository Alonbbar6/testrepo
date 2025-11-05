"use client";

import { useEffect } from "react";
import * as gtag from "../gtag";

interface ModuleProps {
  moduleId: string;
  moduleName: string;
}

export default function Module({ moduleId, moduleName }: ModuleProps) {
  useEffect(() => {
    // Trigger page_view for module when loaded
    gtag.event({
      action: "module_start",
      params: {
        module_id: moduleId,
        module_name: moduleName,
      },
    });

    return () => {
      // Optionally track when user leaves module
      gtag.event({
        action: "module_complete",
        params: {
          module_id: moduleId,
          module_name: moduleName,
        },
      });
    };
  }, [moduleId, moduleName]);

  return (
    <div>
      <h2>{moduleName}</h2>
      <p>Content for {moduleName} goes here...</p>
    </div>
  );
}
