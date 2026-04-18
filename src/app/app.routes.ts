import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { StudentList } from './components/student-list/student-list';
import { AddStudent } from './components/add-student/add-student';
import { StudentDetails } from './components/student-details/student-details';
import { EditStudent } from './components/edit-student/edit-student';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'students', component: StudentList },
  { path: 'add-student', component: AddStudent },
  { path: 'student/:id', component: StudentDetails },
  { path: 'edit-student/:id', component: EditStudent },
  { path: '', redirectTo: '/home', pathMatch: 'full' }, 
  { path: '**', redirectTo: '/home' } 
];