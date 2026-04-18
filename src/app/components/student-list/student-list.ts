import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student-service';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Student } from '../../models/studentmodel';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css']
})
export class StudentList implements OnInit {
  students$!: Observable<Student[]>;
  searchTerm: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students$ = this.studentService.getStudents();
  }

  get filteredStudents$(): Observable<Student[]> {
    return this.students$.pipe(
      map(students => {
        if (!this.searchTerm) {
          return students;
        }
        return students.filter(student => 
          student.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          student.lastName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          student.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          student.department.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
      })
    );
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  onDelete(id: number) {
    this.studentService.deleteStudent(id);
  }
}