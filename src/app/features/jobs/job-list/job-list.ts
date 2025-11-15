import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { JobPostResponse } from '../../../core/models/job.model';
import { JobService } from '../../../core/services/job.service';

@Component({
  selector: 'app-job-list',
  imports: [CommonModule],
  templateUrl: './job-list.html',
  styleUrl: './job-list.scss',
})
export class JobList implements OnInit {
  jobPosts: JobPostResponse[] = [];
  loading = false;

  constructor(private readonly jobService: JobService) {}

  ngOnInit() {
    this.loading = true;
    this.jobService.searchJobs().subscribe({
      next: (res) => {
        this.jobPosts = res.content;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
