export interface Pagination {
  page: number;
  size: number;
}

export interface SortOptions {
  by: string;
  direction: 'asc' | 'desc';
}


export interface PagedResponse<T> {
  content: T[];
  currentPage: number;
  totalItems: number;
  totalPages: number;
}
