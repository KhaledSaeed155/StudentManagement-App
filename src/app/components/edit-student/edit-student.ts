import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student-service';
import { ToastService } from '../../services/toast.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './edit-student.html',
  styleUrl: './edit-student.css',
})
export class EditStudent implements OnInit {
  studentForm!: FormGroup;
  studentId!: number;
  isLoading = true;
  isSubmitting = false;
  studentName = '';
  departments: string[] = [];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private toast: ToastService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.departments = this.studentService.DEPARTMENTS;
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadStudentData();
  }

  loadStudentData(): void {
    const student = this.studentService.getStudentById(this.studentId);

    if (!student) {
      this.toast.error('Not Found', 'Student record could not be found.');
      this.router.navigate(['/students']);
      return;
    }

    this.studentName = `${student.firstName} ${student.lastName}`;

    this.studentForm = this.fb.group({
      id:             [student.id],
      firstName:      [student.firstName, [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName:       [student.lastName,  [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      age:            [student.age,       [Validators.required, Validators.min(16), Validators.max(100)]],
      gender:         [student.gender,    Validators.required],
      email:          [student.email,     [Validators.required, Validators.email]],
      phone:          [student.phone,     [Validators.pattern(/^[\+\d\s\-\(\)]{7,20}$/)]],
      address:        [student.address],
      city:           [student.city],
      country:        [student.country],
      department:     [student.department, Validators.required],
      level:          [student.level,      [Validators.required, Validators.min(1), Validators.max(5)]],
      GPA:            [student.GPA,        [Validators.required, Validators.min(0), Validators.max(4)]],
      enrollmentDate: [student.enrollmentDate, Validators.required],
      isActive:       [student.isActive],
    });

    this.isLoading = false;
  }

  isInvalid(field: string): boolean {
    const ctrl = this.studentForm.get(field);
    return !!(ctrl?.invalid && ctrl?.touched);
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      this.toast.warning('Validation Error', 'Please fix the highlighted fields.');
      return;
    }

    this.isSubmitting = true;
    this.studentService.updateStudent(this.studentForm.value);
    this.toast.success('Student Updated', `${this.studentForm.value.firstName} ${this.studentForm.value.lastName}'s record has been saved.`);
    this.router.navigate(['/student', this.studentId]);
  }

  onCancel(): void {
    this.router.navigate(['/student', this.studentId]);
  }
}
