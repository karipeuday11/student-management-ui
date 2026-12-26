import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [];

  private nextId = 1;

  getStudents(): Student[] {
    return [...this.students];
  }

  addStudent(student: Omit<Student, 'id'>): void {

    const newStudent: Student = {
      ...student,
      id: this.nextId++
    };

    this.students.push(newStudent);
  }

  getStudentById(id: number): Student | undefined {
  return this.students.find(student => student.id === id);
}

  emailExists(email: string, excludeId?: number): boolean {
  return this.students.some(student =>
    student.email.toLowerCase().trim() === email.toLowerCase().trim() &&
    student.id !== excludeId
  );
}

  updateStudent(updatedStudent: Student): void {

    const index = this.students.findIndex(
      student => student.id === updatedStudent.id
    );

    if (index !== -1) {
      this.students[index] = updatedStudent;
    }
  }

  deleteStudent(id: number): void {

    this.students = this.students.filter(
      student => student.id !== id
    );
  }

  searchStudents(searchText: string): Student[] {

    const search = searchText.toLowerCase().trim();

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }
}