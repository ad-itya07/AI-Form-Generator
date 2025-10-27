// src/app/(dashboard)/dashboard/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { toast } from "sonner";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Define the shape of our form object
interface IForm {
  _id: string;
  title: string;
  publicId: string;
  createdAt: string;
}

export default function DashboardPage() {
  // State for the AI Generator
  const [prompt, setPrompt] = useState("");
  const [title, setTitle] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // State for the Form List
  const [forms, setForms] = useState<IForm[]>([]);
  const [isLoadingForms, setIsLoadingForms] = useState(true);

  // --- Form List Logic ---
  const fetchForms = async () => {
    setIsLoadingForms(true);
    try {
      const res = await api.get("/forms");
      setForms(res.data);
    } catch (error) {
      toast("Error", { description: "Failed to fetch your forms." });
    } finally {
      setIsLoadingForms(false);
    }
  };

  // Fetch forms on initial component load
  useEffect(() => {
    fetchForms();
  }, []);

  // --- AI Generator Logic ---
  const handleGenerateForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) {
      toast("Prompt is required");
      return;
    }

    setIsGenerating(true);
    try {
      const res = await api.post("/forms/generate", {
        prompt: prompt,
        title: title || "Untitled Form",
      });

      toast("Success!", { description: "Your new form has been generated." });

      // Add the new form to the top of the list
      setForms([res.data, ...forms]);
      // Reset the generator form
      setPrompt("");
      setTitle("");
    } catch (error) {
      toast("Error", { description: "Failed to generate form. Please try again."});
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* === AI FORM GENERATOR === */}
        <Card>
          <CardHeader>
            <CardTitle>Create New Form</CardTitle>
            <CardDescription>
              Describe the form you want to build in plain English.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleGenerateForm} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Form Title (Optional)</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Customer Signup"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prompt">Form Prompt</Label>
                <Textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., A contact form with name, email, and a message"
                  rows={5}
                />
              </div>
              <Button type="submit" disabled={isGenerating} className="w-full">
                {isGenerating ? "Generating..." : "Generate Form"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* === MY FORMS LIST === */}
        <Card>
          <CardHeader>
            <CardTitle>My Forms</CardTitle>
            <CardDescription>
              View your existing forms and their submissions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingForms ? (
              <p>Loading forms...</p>
            ) : forms.length === 0 ? (
              <p>You haven't created any forms yet.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Public Link</TableHead>
                    <TableHead>Submissions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {forms.map((form) => (
                    <TableRow key={form._id}>
                      <TableCell className="font-medium">
                        {form.title}
                      </TableCell>
                      <TableCell>
                        <a
                          href={`/form/${form.publicId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          Open Form
                        </a>
                      </TableCell>
                      <TableCell>
                        {/* We'll create this page next */}
                        <Link
                          href={`/dashboard/form/${form._id}/submissions`}
                          className="text-blue-600 hover:underline"
                        >
                          View
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
