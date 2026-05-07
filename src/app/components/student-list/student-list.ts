import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, combineLatest, BehaviorSubject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import { StudentService } from '../../services/student-service';
import { ToastService } from '../../services/toast.service';
import { Student } from '../../models/studentmodel';

type SortField = 'name' | 'department' | 'level' | 'GPA' | 'enrollmentDate';
type SortDir = 'asc' | 'desc';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css'],
})
export class StudentList implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  allStudents: Student[] = [];
  displayedStudents: Student[] = [];

  searchTerm = '';
  selectedDept = '';
  selectedStatus = '';
  sortField: SortField = 'name';
  sortDir: SortDir = 'asc';

  departments: string[] = [];
  totalCount = 0;

  // Confirm delete
  pendingDeleteId: number | null = null;

  constructor(
    private studentService: StudentService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.departments = this.studentService.DEPARTMENTS;

    this.studentService.getStudents()
      .pipe(takeUntil(this.destroy$))
      .subscribe(students => {
        this.allStudents = students;
        this.totalCount = students.length;
        this.applyFilters();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onDeptChange(dept: string): void {
    this.selectedDept = dept;
    this.applyFilters();
  }

  onStatusChange(status: string): void {
    this.selectedStatus = status;
    this.applyFilters();
  }

  setSort(field: SortField): void {
    if (this.sortField === field) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDir = 'asc';
    }
    this.applyFilters();
  }

  getSortIcon(field: SortField): string {
    if (this.sortField !== field) return '↕';
    return this.sortDir === 'asc' ? '↑' : '↓';
  }

  private applyFilters(): void {
    let result = [...this.allStudents];

    // Search
    const term = this.searchTerm.toLowerCase().trim();
    if (term) {
      result = result.filter(s =>
        `${s.firstName} ${s.lastName}`.toLowerCase().includes(term) ||
        s.email.toLowerCase().includes(term) ||
        s.department.toLowerCase().includes(term) ||
        s.city.toLowerCase().includes(term)
      );
    }

    // Department filter
    if (this.selectedDept) {
      result = result.filter(s => s.department === this.selectedDept);
    }

    // Status filter
    if (this.selectedStatus === 'active') {
      result = result.filter(s => s.isActive);
    } else if (this.selectedStatus === 'inactive') {
      result = result.filter(s => !s.isActive);
    }

    // Sort
    result.sort((a, b) => {
      let valA: string | number;
      let valB: string | number;

      switch (this.sortField) {
        case 'name':
          valA = `${a.firstName} ${a.lastName}`.toLowerCase();
          valB = `${b.firstName} ${b.lastName}`.toLowerCase();
          break;
        case 'department':
          valA = a.department.toLowerCase();
          valB = b.department.toLowerCase();
          break;
        case 'level':
          valA = a.level;
          valB = b.level;
          break;
        case 'GPA':
          valA = a.GPA;
          valB = b.GPA;
          break;
        case 'enrollmentDate':
          valA = new Date(a.enrollmentDate).getTime();
          valB = new Date(b.enrollmentDate).getTime();
          break;
        default:
          return 0;
      }

      if (valA < valB) return this.sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    this.displayedStudents = result;
  }

  confirmDelete(id: number): void {
    this.pendingDeleteId = id;
  }

  cancelDelete(): void {
    this.pendingDeleteId = null;
  }

  executeDelete(): void {
    if (this.pendingDeleteId === null) return;
    const student = this.allStudents.find(s => s.id === this.pendingDeleteId);
    this.studentService.deleteStudent(this.pendingDeleteId);
    this.toast.success(
      'Student Removed',
      student ? `${student.firstName} ${student.lastName} has been deleted.` : 'Student deleted.'
    );
    this.pendingDeleteId = null;
  }

  getGpaClass(gpa: number): string {
    if (gpa >= 3.5) return 'gpa-excellent';
    if (gpa >= 3.0) return 'gpa-good';
    if (gpa >= 2.5) return 'gpa-average';
    return 'gpa-poor';
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedDept = '';
    this.selectedStatus = '';
    this.applyFilters();
  }

  get hasActiveFilters(): boolean {
    return !!(this.searchTerm || this.selectedDept || this.selectedStatus);
  }
}
