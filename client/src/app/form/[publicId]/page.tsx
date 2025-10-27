// src/app/form/[publicId]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import api from "@/lib/api";
import { toast } from "sonner";

import { FileUploader } from "@/components/FileUploader"; // Our new component
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

// This is the type for a single field in our schema
interface IFormField {
  _id: string;
  name: string;
  label: string;
  type: "text" | "email" | "number" | "textarea" | "file";
  fileType?: "image" | "any";
}

// This is the type for the form data we fetch
interface IFormSchema {
  title: string;
  jsonSchema: IFormField[];
}

export default function PublicFormPage() {
  const [formSchema, setFormSchema] = useState<IFormSchema | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const params = useParams();
  const { publicId } = params;

  // Get react-hook-form's tools
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  // --- 1. Fetch the Form Schema ---
  useEffect(() => {
    if (publicId) {
      const fetchSchema = async () => {
        setIsLoading(true);
        try {
          const res = await api.get(`/forms/public/${publicId}`);
          setFormSchema(res.data);
        } catch (error) {
          toast("Error", {
            description: "Form not found or has expired.",
          });
          setFormSchema(null); // Set to null on error
        } finally {
          setIsLoading(false);
        }
      };
      fetchSchema();
    }
  }, [publicId, toast]);

  // --- 2. Handle the Form Submission ---
  const onSubmit = async (data: any) => {
    // 'data' will be a clean JSON object like:
    // { "full_name": "Jane", "profile_pic": "http://cloudinary.url/..." }
    try {
      await api.post(`/forms/public/${publicId}/submit`, data);
      toast("Success!", {
        description: "Your submission has been received.",
      });
      setIsSubmitted(true); // Show a "thank you" message
    } catch (error) {
      toast("Error", {
        description: "Failed to submit form. Please try again.",
      });
    }
  };

  // --- 3. Render the UI ---

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading form...
      </div>
    );
  }

  if (!formSchema) {
    return (
      <div className="flex min-h-screen items-center justify-center text-red-600">
        This form could not be found.
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Thank You!</CardTitle>
            <CardDescription>
              Your submission has been received.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">{formSchema.title}</CardTitle>
          <CardDescription>Please fill out the form below.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {formSchema.jsonSchema.map((field) => (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={field.name}>{field.label}</Label>

                {/* Use <Controller> to bridge react-hook-form with our UI components */}
                <Controller
                  name={field.name}
                  control={control}
                  render={({ field: { onChange, value } }) => {
                    // Render a different component based on the field type
                    switch (field.type) {
                      case "file":
                        return (
                          <FileUploader
                            onChange={onChange} // This updates the form state with the URL
                            fileType={field.fileType || "any"}
                          />
                        );
                      case "textarea":
                        return (
                          <Textarea
                            id={field.name}
                            value={value}
                            onChange={onChange}
                            placeholder={`Enter your ${field.label.toLowerCase()}...`}
                          />
                        );
                      case "email":
                      case "text":
                      case "number":
                      default:
                        return (
                          <Input
                            id={field.name}
                            type={field.type}
                            value={value}
                            onChange={onChange}
                            placeholder={`Enter your ${field.label.toLowerCase()}...`}
                          />
                        );
                    }
                  }}
                />
              </div>
            ))}
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
