import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Student } from '../models/studentmodel';

export interface DashboardStats {
  total: number;
  active: number;
  inactive: number;
  avgGPA: number;
  departments: { name: string; count: number }[];
  topPerformers: Student[];
  recentStudents: Student[];
  gpaDistribution: { label: string; count: number; color: string }[];
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private studentsList: Student[] = [
    {
      id: 1,
      firstName: 'Ali',
      lastName: 'Hassan',
      age: 21,
      gender: 'Male',
      email: 'ali.hassan@university.edu',
      phone: '+20 100 000 0001',
      address: '12 Tahrir Square',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Computer Science',
      level: 3,
      GPA: 3.8,
      enrollmentDate: '2022-09-01',
      isActive: true,
    },
    {
      id: 2,
      firstName: 'Sara',
      lastName: 'Ahmed',
      age: 20,
      gender: 'Female',
      email: 'sara.ahmed@university.edu',
      phone: '+20 100 000 0002',
      address: '45 Nile Corniche',
      city: 'Alexandria',
      country: 'Egypt',
      department: 'Business',
      level: 2,
      GPA: 3.5,
      enrollmentDate: '2023-09-01',
      isActive: true,
    },
    {
      id: 3,
      firstName: 'Mohamed',
      lastName: 'Khalil',
      age: 23,
      gender: 'Male',
      email: 'mohamed.khalil@university.edu',
      phone: '+20 100 000 0003',
      address: '7 El-Haram Street',
      city: 'Giza',
      country: 'Egypt',
      department: 'Engineering',
      level: 4,
      GPA: 2.9,
      enrollmentDate: '2021-09-01',
      isActive: true,
    },
    {
      id: 4,
      firstName: 'Nour',
      lastName: 'Ibrahim',
      age: 22,
      gender: 'Female',
      email: 'nour.ibrahim@university.edu',
      phone: '+20 100 000 0004',
      address: '3 Mansoura Road',
      city: 'Mansoura',
      country: 'Egypt',
      department: 'Medicine',
      level: 3,
      GPA: 3.9,
      enrollmentDate: '2022-09-01',
      isActive: true,
    },
    {
      id: 5,
      firstName: 'Omar',
      lastName: 'Farouk',
      age: 24,
      gender: 'Male',
      email: 'omar.farouk@university.edu',
      phone: '+20 100 000 0005',
      address: '88 Port Said Ave',
      city: 'Port Said',
      country: 'Egypt',
      department: 'IT',
      level: 4,
      GPA: 2.4,
      enrollmentDate: '2021-09-01',
      isActive: false,
    },
    {
      id: 6,
      firstName: 'Layla',
      lastName: 'Mostafa',
      age: 19,
      gender: 'Female',
      email: 'layla.mostafa@university.edu',
      phone: '+20 100 000 0006',
      address: '22 Aswan Street',
      city: 'Aswan',
      country: 'Egypt',
      department: 'Computer Science',
      level: 1,
      GPA: 3.6,
      enrollmentDate: '2024-09-01',
      isActive: true,
    },
    {
      id: 7,
      firstName: 'Youssef',
      lastName: 'Samir',
      age: 21,
      gender: 'Male',
      email: 'youssef.samir@university.edu',
      phone: '+20 100 000 0007',
      address: '15 Luxor Road',
      city: 'Luxor',
      country: 'Egypt',
      department: 'Business',
      level: 3,
      GPA: 3.1,
      enrollmentDate: '2022-09-01',
      isActive: true,
    },
    {
      id: 8,
      firstName: 'Hana',
      lastName: 'Adel',
      age: 20,
      gender: 'Female',
      email: 'hana.adel@university.edu',
      phone: '+20 100 000 0008',
      address: '9 Suez Canal Blvd',
      city: 'Suez',
      country: 'Egypt',
      department: 'Engineering',
      level: 2,
      GPA: 3.3,
      enrollmentDate: '2023-09-01',
      isActive: true,
    },
    {
      id: 9,
      firstName: 'Karim',
      lastName: 'Nasser',
      age: 22,
      gender: 'Male',
      email: 'karim.nasser@university.edu',
      phone: '+20 100 000 0009',
      address: '31 Zamalek Island',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Medicine',
      level: 3,
      GPA: 2.7,
      enrollmentDate: '2022-09-01',
      isActive: false,
    },
    {
      id: 10,
      firstName: 'Dina',
      lastName: 'Ramadan',
      age: 23,
      gender: 'Female',
      email: 'dina.ramadan@university.edu',
      phone: '+20 100 000 0010',
      address: '5 Heliopolis Square',
      city: 'Cairo',
      country: 'Egypt',
      department: 'IT',
      level: 4,
      GPA: 3.7,
      enrollmentDate: '2021-09-01',
      isActive: true,
    },
  ];

  private studentsSubject = new BehaviorSubject<Student[]>(this.studentsList);
  students$: Observable<Student[]> = this.studentsSubject.asObservable();

  readonly DEPARTMENTS = [
    'Computer Science',
    'IT',
    'Engineering',
    'Business',
    'Medicine',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Law',
    'Arts',
  ];

  getStudents(): Observable<Student[]> {
    return this.students$;
  }

  getStudentById(id: number): Student | undefined {
    return this.studentsList.find(s => s.id === id);
  }

  addStudent(student: Student): void {
    // Ensure unique ID
    student.id = Date.now();
    this.studentsList = [...this.studentsList, student];
    this.studentsSubject.next(this.studentsList);
  }

  updateStudent(updated: Student): void {
    const index = this.studentsList.findIndex(s => s.id === updated.id);
    if (index !== -1) {
      this.studentsList = [
        ...this.studentsList.slice(0, index),
        updated,
        ...this.studentsList.slice(index + 1),
      ];
      this.studentsSubject.next(this.studentsList);
    }
  }

  deleteStudent(id: number): void {
    this.studentsList = this.studentsList.filter(s => s.id !== id);
    this.studentsSubject.next(this.studentsList);
  }

  /** Computed dashboard statistics as an Observable */
  getDashboardStats(): Observable<DashboardStats> {
    return this.students$.pipe(
      map(students => {
        const active = students.filter(s => s.isActive).length;
        const avgGPA =
          students.length > 0
            ? Math.round((students.reduce((sum, s) => sum + s.GPA, 0) / students.length) * 100) / 100
            : 0;

        // Department breakdown
        const deptMap = new Map<string, number>();
        students.forEach(s => deptMap.set(s.department, (deptMap.get(s.department) ?? 0) + 1));
        const departments = Array.from(deptMap.entries())
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count);

        // Top 5 performers by GPA
        const topPerformers = [...students]
          .filter(s => s.isActive)
          .sort((a, b) => b.GPA - a.GPA)
          .slice(0, 5);

        // 5 most recently enrolled
        const recentStudents = [...students]
          .sort((a, b) => new Date(b.enrollmentDate).getTime() - new Date(a.enrollmentDate).getTime())
          .slice(0, 5);

        // GPA distribution buckets
        const gpaDistribution = [
          { label: '3.5 – 4.0', count: students.filter(s => s.GPA >= 3.5).length, color: '#16a34a' },
          { label: '3.0 – 3.4', count: students.filter(s => s.GPA >= 3.0 && s.GPA < 3.5).length, color: '#2563eb' },
          { label: '2.5 – 2.9', count: students.filter(s => s.GPA >= 2.5 && s.GPA < 3.0).length, color: '#d97706' },
          { label: 'Below 2.5', count: students.filter(s => s.GPA < 2.5).length, color: '#dc2626' },
        ];

        return {
          total: students.length,
          active,
          inactive: students.length - active,
          avgGPA,
          departments,
          topPerformers,
          recentStudents,
          gpaDistribution,
        };
      })
    );
  }
}
