import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { Job } from '../../data/jobs';

@Component({
  selector: 'app-job-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-modal.component.html',
})
export class JobModalComponent {
  @Input() job: Job | null = null;
  @Output() closed = new EventEmitter<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.job) this.close();
  }

  close(): void {
    this.closed.emit();
  }

  badgeClass(type: Job['type']): string {
    switch (type) {
      case 'Full-time': return 'badge badge-fulltime';
      case 'Contract': return 'badge badge-contract';
      case 'C2H': return 'badge badge-cth';
      default: return 'badge';
    }
  }
}
