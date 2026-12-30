import { apiRequest } from "../../../shared/api/client";
import type { CoursesResponse } from "../types/course.types";

export function getCoursesRequest(): Promise<CoursesResponse> {
  return apiRequest<CoursesResponse>("/courses");
}
