"use client";
import { HugeiconsIcon, IconSvgElement } from "@hugeicons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LayoutButton({
  text,
  icon,
  path,
}: {
  text: string;
  icon: IconSvgElement;
  path: string;
}) {
  const currentPath = usePathname();
  const isActive = currentPath.startsWith(path);

  return (
    <Link
      href={path}
      className={`flex flex-row items-center gap-2 px-4 py-2 hover:bg-primary hover:text-white rounded-lg transition-colors duration-100  ${
        isActive ? "bg-primary text-white font-semibold" : ""
      }`}
    >
      <HugeiconsIcon icon={icon} />
      {text}
    </Link>
  );
}
