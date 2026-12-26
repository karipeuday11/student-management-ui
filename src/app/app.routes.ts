import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';

import { StudentForm } from './components/student-form/student-form';

import { StudentList } from './components/student-list/student-list';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'students',
    component: StudentList
  },
  {
    path: 'students/new',
    component: StudentForm
  },
  {
    path: 'students/edit/:id',
    component: StudentForm
  }
];