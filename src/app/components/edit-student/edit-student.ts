import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../services/student-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../../models/studentmodel';

@Component({
  selector: 'app-edit-student',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-student.html',
  styleUrl: './edit-student.css'
})
export class EditStudent implements OnInit {
  studentForm!: FormGroup;
  studentId!: number;
  isLoading: boolean = true;

  constructor(
    private fb: FormBuilder, 
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get student ID from route
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));
    
    // Load student data
    this.loadStudentData();
  }

  loadStudentData(): void {
    const student = this.studentService.getStudentById(this.studentId);
    
    if (student) {
      // Initialize form with student data
      this.studentForm = this.fb.group({
        id: [student.id],
        firstName: [student.firstName, [Validators.required, Validators.minLength(2)]],
        lastName: [student.lastName, Validators.required],
        age: [student.age, [Validators.min(16), Validators.max(100)]],
        gender: [student.gender],
        email: [student.email, [Validators.required, Validators.email]],
        phone: [student.phone],
        address: [student.address],
        city: [student.city],
        country: [student.country],
        department: [student.department, Validators.required],
        level: [student.level, [Validators.min(1), Validators.max(5)]],
        GPA: [student.GPA, [Validators.required, Validators.min(0), Validators.max(4)]],
        enrollmentDate: [student.enrollmentDate],
        isActive: [student.isActive]
      });
      this.isLoading = false;
    } else {
      // Student not found, redirect to students list
      this.router.navigate(['/students']);
    }
  }

  onSubmit(): void {
    if (this.studentForm.valid) {
      this.studentService.updateStudent(this.studentForm.value);
      this.router.navigate(['/students']);
    }
  }

  onCancel(): void {
    this.router.navigate(['/students']);
  }
}
