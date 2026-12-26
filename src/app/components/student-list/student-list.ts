import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];

  searchText: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  searchStudents(): void {
    this.students = this.studentService.searchStudents(
      this.searchText
    );
  }

  deleteStudent(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id);
      this.searchStudents();
    }
  }
}