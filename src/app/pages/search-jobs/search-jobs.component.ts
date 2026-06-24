import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JOBS, Job, JobType } from '../../data/jobs';
import { JobModalComponent } from '../../components/job-modal/job-modal.component';

@Component({
  selector: 'app-search-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule, JobModalComponent],
  templateUrl: './search-jobs.component.html',
})
export class SearchJobsComponent {
  jobs = JOBS;

  searchTerm = '';
  locationTerm = '';
  typeFilter: JobType | '' = '';

  selectedJob: Job | null = null;

  get filteredJobs(): Job[] {
    const term = this.searchTerm.trim().toLowerCase();
    const loc = this.locationTerm.trim().toLowerCase();

    return this.jobs.filter((job) => {
      const matchesTerm =
        !term ||
        job.title.toLowerCase().includes(term) ||
        job.company.toLowerCase().includes(term);
      const matchesLocation = !loc || job.location.toLowerCase().includes(loc);
      const matchesType = !this.typeFilter || job.type === this.typeFilter;
      return matchesTerm && matchesLocation && matchesType;
    });
  }

  badgeClass(type: JobType): string {
    switch (type) {
      case 'Full-time': return 'badge badge-fulltime';
      case 'Contract': return 'badge badge-contract';
      case 'C2H': return 'badge badge-cth';
      default: return 'badge';
    }
  }

  openJob(job: Job): void {
    this.selectedJob = job;
    document.body.style.overflow = 'hidden';
  }

  closeJob(): void {
    this.selectedJob = null;
    document.body.style.overflow = '';
  }
}
