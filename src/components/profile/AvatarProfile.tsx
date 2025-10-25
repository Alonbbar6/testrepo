"use client";

import { useState } from "react";
import Image from "next/image";

export default function AvatarProfile({ avatar_url }: { avatar_url: string }) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }

      setSelectedFile(file);

      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearSelection = () => {
    setPreviewUrl(null);
    setSelectedFile(null);
    const input = document.getElementById("avatar") as HTMLInputElement;
    if (input) {
      input.value = "";
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="w-32 h-32 relative">
        <Image
          src={previewUrl || avatar_url || "https://placehold.co/100x100.png"}
          alt="Profile Picture"
          width={128}
          height={128}
          className="rounded-full object-cover w-[128px] h-[128px]"
        />
        <div className="absolute inset-0 rounded-full border-2 border-blue-500"></div>

        <input
          id="avatar"
          name="avatar"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        <label
          htmlFor="avatar"
          className="absolute inset-0 cursor-pointer"
        ></label>
      </div>

      {/* Información del archivo seleccionado */}
      {selectedFile && (
        <div className="text-center space-y-2">
          <div className="text-sm text-gray-600">
            <p className="font-medium">{selectedFile.name}</p>
            <p className="text-xs">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={clearSelection}
              className="px-3 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              Upload
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
