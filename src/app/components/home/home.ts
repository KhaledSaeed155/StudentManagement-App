import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { StudentService, DashboardStats } from '../../services/student-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  stats$!: Observable<DashboardStats>;

  readonly deptColors = [
    '#6366f1', '#10b981', '#f59e0b', '#ef4444',
    '#8b5cf6', '#06b6d4', '#f43f5e', '#14b8a6',
    '#84cc16', '#ec4899',
  ];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.stats$ = this.studentService.getDashboardStats();
  }

  getGpaClass(gpa: number): string {
    if (gpa >= 3.5) return 'gpa-excellent';
    if (gpa >= 3.0) return 'gpa-good';
    if (gpa >= 2.5) return 'gpa-average';
    return 'gpa-poor';
  }

  getBarWidth(count: number, total: number): number {
    return total > 0 ? Math.round((count / total) * 100) : 0;
  }
}
