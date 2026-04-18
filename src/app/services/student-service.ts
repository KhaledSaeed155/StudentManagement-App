import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student } from '../models/studentmodel';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  // 1. القائمة الخاصة (Private) اللي فيها البيانات فعلياً
  private studentsList: Student[] = [
    {
      id: 1,
      firstName: "Ali",
      lastName: "Hassan",
      age: 21,
      gender: "Male",
      email: "ali.hassan@email.com",
      phone: "01000000000",
      address: "12 Main Street",
      city: "Cairo",
      country: "Egypt",
      department: "Computer Science",
      level: 3,
      GPA: 3.2,
      enrollmentDate: "2023-09-01",
      isActive: true
    }
  ];

  // 2. الـ BehaviorSubject: هو اللي بيخزن الداتا وبيحدثها
  private studentsSubject = new BehaviorSubject<Student[]>(this.studentsList);

  // 3. الـ Observable: هو اللي الـ Components هتعمل فيه Subscribe (للقراءة فقط)
  students$: Observable<Student[]> = this.studentsSubject.asObservable();

  constructor() { }

  // ميثود لجلب كل الطلاب (كـ Observable)
  getStudents() {
    return this.students$;
  }

  // ميثود لإضافة طالب جديد
  addStudent(student: Student) {
    // بنعمل Copy للقائمة القديمة ونضيف الجديد (زي الـ Spread operator في React)
    this.studentsList = [...this.studentsList, student];
    // بنبعت القائمة الجديدة لكل المشتركين
    this.studentsSubject.next(this.studentsList);
  }

  // ميثود لحذف طالب
  deleteStudent(id: number) {
    this.studentsList = this.studentsList.filter(s => s.id !== id);
    this.studentsSubject.next(this.studentsList);
  }

  // ميثود لجلب طالب واحد بالـ ID (عشان صفحة الـ Details)
  getStudentById(id: number): Student | undefined {
    return this.studentsList.find(s => s.id === id);
  }

  // ميثود لتحديث طالب موجود
  updateStudent(updatedStudent: Student) {
    const index = this.studentsList.findIndex(s => s.id === updatedStudent.id);
    if (index !== -1) {
      // Update the student at the found index
      this.studentsList[index] = updatedStudent;
      // Notify all subscribers about the update
      this.studentsSubject.next(this.studentsList);
    }
  }
}