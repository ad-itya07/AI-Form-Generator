// src/components/FileUploader.tsx
"use client";

import { useState } from "react";
import api from "@/lib/api";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

// Define the props our component will accept
interface FileUploaderProps {
  // This 'onChange' comes from react-hook-form's <Controller>
  // It's how we report the final URL back to the form's state
  onChange: (url: string) => void;
  fileType: "image" | "any";
}

export function FileUploader({ onChange, fileType }: FileUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setIsUploading(true);

    // Create a FormData object to send the file
    const formData = new FormData();
    formData.append("file", file);

    try {
      // Send the file to our backend upload endpoint
      const res = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const { url } = res.data;

      // File uploaded successfully, call onChange to update the form state
      onChange(url);

      toast("Success", {
        description: "File uploaded successfully.",
      });
    } catch (error) {
      console.error(error);
      toast("Error", {
        description: "File upload failed."
      });
      // Clear the input on failure
      setFileName("");
      e.target.value = "";
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Input
        type="file"
        onChange={handleFileChange}
        disabled={isUploading}
        accept={fileType === "image" ? "image/*" : "*/*"}
        className="text-gray-700"
      />
      {isUploading && (
        <p className="text-sm text-blue-600">Uploading {fileName}...</p>
      )}
      {!isUploading && fileName && (
        <p className="text-sm text-green-600">Uploaded: {fileName}</p>
      )}
    </div>
  );
}
