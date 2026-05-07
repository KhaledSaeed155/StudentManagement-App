import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student-service';
import { Student } from '../../models/studentmodel';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails implements OnInit {
  student: Student | undefined;

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = this.studentService.getStudentById(id);
  }

  getGpaClass(gpa: number): string {
    if (gpa >= 3.5) return 'gpa-excellent';
    if (gpa >= 3.0) return 'gpa-good';
    if (gpa >= 2.5) return 'gpa-average';
    return 'gpa-poor';
  }

  getGpaLabel(gpa: number): string {
    if (gpa >= 3.5) return 'Excellent';
    if (gpa >= 3.0) return 'Good';
    if (gpa >= 2.5) return 'Average';
    return 'At Risk';
  }

  getLevelLabel(level: number): string {
    const labels: Record<number, string> = {
      1: 'Year 1 — Freshman',
      2: 'Year 2 — Sophomore',
      3: 'Year 3 — Junior',
      4: 'Year 4 — Senior',
      5: 'Year 5 — Graduate',
    };
    return labels[level] ?? `Level ${level}`;
  }
}
