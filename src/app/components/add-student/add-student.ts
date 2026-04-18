import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../services/student-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-student',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css'
})
export class AddStudent implements OnInit {
  studentForm!: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // بناء الـ Form وتحديد الحقول المطلوبة (Validation)
    this.studentForm = this.fb.group({
      id: [Date.now()], // ID بسيط معتمد على الوقت
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', Validators.required],
      age: [18, [Validators.min(16), Validators.max(100)]],
      gender: [''],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      address: [''],
      city: [''],
      country: [''],
      department: ['', Validators.required],
      level: [1, [Validators.min(1), Validators.max(5)]],
      GPA: [0, [Validators.required, Validators.min(0), Validators.max(4)]],
      enrollmentDate: [new Date().toISOString().split('T')[0]],
      isActive: [true]
    });
  }

  onSubmit() {
    if (this.studentForm.valid) {
      // نبعت البيانات للـ Service
      this.studentService.addStudent(this.studentForm.value);
      
      // نرجعه لصفحة الجدول عشان يشوف الطالب الجديد زاد
      this.router.navigate(['/students']);
    }
  }
}
