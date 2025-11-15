import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobPostResponse, JobSearchRequest } from '../models/job.model';
import { PagedResponse } from '../models/pagination.model';

@Injectable({ providedIn: 'root' })
export class JobService {
  private readonly baseUrl = 'http://localhost:8080/api/jobs';
  private readonly defaultSearchPayload: JobSearchRequest = {pagination: {page: 0, size: 10}};

  constructor(private readonly http: HttpClient) {}

  searchJobs(payload: JobSearchRequest = this.defaultSearchPayload): Observable<PagedResponse<JobPostResponse>> {
    return this.http.post<PagedResponse<JobPostResponse>>(`${this.baseUrl}/search`, payload);
  }

  getJobById(id: number): Observable<JobPostResponse> {
    return this.http.get<JobPostResponse>(`${this.baseUrl}/${id}`);
  }
}
