// src/app/(dashboard)/dashboard/form/[formId]/submissions/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// --- Define our Types ---
type SubmissionData = Record<string, any>; // e.g., { full_name: "John", "profile_pic": "url..." }

interface ISubmission {
  _id: string;
  data: SubmissionData;
  createdAt: string;
}

// --- Helper Functions ---

// Formats "full_name" into "Full Name"
const formatHeader = (header: string) => {
  return header
    .replace(/_/g, " ") // Replace underscores with spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize each word
};

// Checks if a value is a URL (for rendering links/images)
const isUrl = (value: any): value is string => {
  if (typeof value !== "string") return false;
  return value.startsWith("http://") || value.startsWith("https://");
};

// --- The Page Component ---
export default function SubmissionsPage() {
  const [formTitle, setFormTitle] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<ISubmission[]>([]);
  const [headers, setHeaders] = useState<string[]>([]); // Dynamic columns
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const params = useParams();
  const { formId } = params;

  useEffect(() => {
    if (formId) {
      const fetchSubmissions = async () => {
        setIsLoading(true);
        setError(null);
        try {
          const res = await api.get(`/forms/${formId}/submissions`);
          const { formTitle, submissions } = res.data;

          setFormTitle(formTitle);
          setSubmissions(submissions);

          // --- This is the dynamic part ---
          // Check if there are any submissions
          if (submissions.length > 0) {
            // Get all the keys from the 'data' object of the first submission
            const firstSubmissionData = submissions[0].data;
            const dynamicHeaders = Object.keys(firstSubmissionData);
            setHeaders(dynamicHeaders);
          }
          // ---------------------------------
        } catch (err) {
          setError(
            "Failed to fetch submissions. You may not have permission or the form does not exist."
          );
          toast("Error", { description: "Failed to fetch submissions." });
        } finally {
          setIsLoading(false);
        }
      };
      fetchSubmissions();
    }
  }, [formId, toast]);

  // --- Render Logic ---
  if (isLoading) {
    return <div className="container mx-auto p-8">Loading submissions...</div>;
  }

  if (error) {
    return <div className="container mx-auto p-8 text-red-600">{error}</div>;
  }

  if (!formTitle) {
    return null; // Should be covered by loading/error
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{formTitle}</CardTitle>
          <CardDescription>
            {submissions.length} total submission(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submissions.length === 0 ? (
            <p>No submissions have been received for this form yet.</p>
          ) : (
            <div className="overflow-x-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    {/* Render our dynamic headers */}
                    {headers.map((header) => (
                      <TableHead key={header}>{formatHeader(header)}</TableHead>
                    ))}
                    <TableHead>Date Submitted</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {submissions.map((sub) => (
                    <TableRow key={sub._id}>
                      {/* Render our dynamic data cells */}
                      {headers.map((header) => (
                        <TableCell key={header}>
                          {renderCellData(sub.data[header])}
                        </TableCell>
                      ))}
                      <TableCell>
                        {new Date(sub.createdAt).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// A helper component to render cell data
// This is how we handle file uploads vs. regular text
function renderCellData(data: any) {
  if (isUrl(data)) {
    // Check if it's an image URL
    if (/\.(jpeg|jpg|gif|png|webp)$/i.test(data)) {
      return (
        <a href={data} target="_blank" rel="noopener noreferrer">
          <img
            src={data}
            alt="Uploaded content"
            className="h-16 w-16 rounded-md object-cover"
          />
        </a>
      );
    }
    // Otherwise, just a regular link
    return (
      <a
        href={data}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline"
      >
        View File
      </a>
    );
  }

  // Handle booleans, numbers, etc.
  return String(data);
}
