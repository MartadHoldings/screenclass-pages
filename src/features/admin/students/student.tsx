// This is the Overview component that will be rendered in the admin dashboard
// It will contain the Client component
// The Client component will contain the stats cards and the dynamic table

import { getStudents } from "@/queries/students";
import { getLevels } from "@/queries/levels";
import { Client } from "./Client";

interface StudentPageProps {
  searchParams: {
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
    level?: string;
  };
}

export const Student = async ({ searchParams }: StudentPageProps) => {
  const page = Number(searchParams?.page) || 1;
  const limit = Number(searchParams?.limit) || 10;

  const response = await getStudents(page, limit, {
    search: searchParams?.search,
    status: searchParams?.status,
    level: searchParams?.level,
  });
  const levelsRes = await getLevels();
  const levels =
    "data" in levelsRes && levelsRes.data?.data ? levelsRes.data.data : [];

  console.log(response);

  if ("data" in response) {
    return (
      <>
        <h2 className="text-[1.3rem] font-semibold">All Students</h2>

        <Client studentsData={response.data} levels={levels} />
      </>
    );
  } else {
    // handle the error case
    return <div>Error loading students table</div>;
  }
};
