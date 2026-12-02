import { Student } from "@/features/admin/students";
import React from "react";

interface PageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
    level?: string;
  }>;
}

export default async function page({ searchParams }: PageProps) {
  const params = await searchParams;
  return <Student searchParams={params} />;
}
