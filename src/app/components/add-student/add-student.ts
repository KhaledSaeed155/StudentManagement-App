import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student-service';
import { ToastService } from '../../services/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent implements OnInit {
  studentForm!: FormGroup;
  isSubmitting = false;
  departments: string[] = [];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.departments = this.studentService.DEPARTMENTS;

    this.studentForm = this.fb.group({
      id: [Date.now()],
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName:  ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      age:       [18, [Validators.required, Validators.min(16), Validators.max(100)]],
      gender:    ['', Validators.required],
      email:     ['', [Validators.required, Validators.email]],
      phone:     ['', [Validators.pattern(/^[\+\d\s\-\(\)]{7,20}$/)]],
      address:   [''],
      city:      [''],
      country:   [''],
      department:['', Validators.required],
      level:     [1, [Validators.required, Validators.min(1), Validators.max(5)]],
      GPA:       [0.0, [Validators.required, Validators.min(0), Validators.max(4)]],
      enrollmentDate: [new Date().toISOString().split('T')[0], Validators.required],
      isActive:  [true],
    });
  }

  /** Helper to check if a field is invalid and touched */
  isInvalid(field: string): boolean {
    const ctrl = this.studentForm.get(field);
    return !!(ctrl?.invalid && ctrl?.touched);
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      this.toast.warning('Validation Error', 'Please fill in all required fields correctly.');
      return;
    }

    this.isSubmitting = true;
    this.studentService.addStudent(this.studentForm.value);
    this.toast.success('Student Added', `${this.studentForm.value.firstName} ${this.studentForm.value.lastName} has been registered.`);
    this.router.navigate(['/students']);
  }

  onReset(): void {
    this.studentForm.reset({
      id: Date.now(),
      age: 18,
      level: 1,
      GPA: 0.0,
      enrollmentDate: new Date().toISOString().split('T')[0],
      isActive: true,
    });
  }
}
