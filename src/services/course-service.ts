import type { Course, CourseApiResponse } from "@/types/course";

export async function getCourses(): Promise<Course[]> {
  const response = await fetch("https://api.codingthailand.com/api/course");

  if (!response.ok) {
    throw new Error(`Failed to fetch courses: ${response.status} ${response.statusText}`);
  }

  const json: CourseApiResponse = await response.json();
  return json.data;
}
