import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router'; // 👈 أدوات التنقل
import { StudentService } from '../../services/student-service';
import { Student } from '../../models/studentmodel';

@Component({
  selector: 'app-student-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails implements OnInit {
  student: Student | undefined;

  // بنحقن (Inject) الـ ActivatedRoute عشان نقرأ الـ ID من الـ URL
  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    // 1. قراءة الـ ID من المسار (URL)
    // كلمة 'id' دي هي اللي إحنا سميناها في ملف الـ app.routes.ts
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // 2. طلب بيانات الطالب ده من الـ Service
    this.student = this.studentService.getStudentById(id);
  }
}