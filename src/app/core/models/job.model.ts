import { Pagination, SortOptions } from "./pagination.model";

export interface JobPostResponse {
  id: number;
  title: string;
  description: string;
  location: string;
  salary: number;
  status: string;
  companyName: string;
  postedBy: string;
  postedDate: string;
}

export interface FilterOptions {
  keyword?: string;
  location?: string;
  status?: string;
  companyName?: string;
}

export interface JobSearchRequest {
  pagination?: Pagination;
  sort?: SortOptions;
  filter?: FilterOptions;
}


