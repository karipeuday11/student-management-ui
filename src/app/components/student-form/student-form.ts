import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit {

  studentForm: FormGroup;

  isEditMode = false;

  studentId = 0;

  successMessage = '';

  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.studentForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      age: ['', [
        Validators.required,
        Validators.min(16),
        Validators.max(100)
      ]]
    });
  }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.studentId = Number(id);

      const student = this.studentService.getStudentById(
        this.studentId
      );

      if (student) {
        this.studentForm.patchValue(student);
      }
    }
  }

  onSubmit(): void {

  this.errorMessage = '';
  this.successMessage = '';

  if (this.studentForm.invalid) {
    this.studentForm.markAllAsTouched();
    return;
  }

  const formData = this.studentForm.value;

  const duplicateEmail = this.studentService.emailExists(
    formData.email,
    this.isEditMode ? this.studentId : undefined
  );

  if (duplicateEmail) {
    this.errorMessage = 'This email address is already registered.';
    return;
  }

  if (this.isEditMode) {

    const updatedStudent = {
      id: this.studentId,
      ...formData
    };

    this.studentService.updateStudent(updatedStudent);

    this.successMessage = 'Student updated successfully!';

  } else {

    this.studentService.addStudent(formData);

    this.successMessage = 'Student added successfully!';

    this.studentForm.reset();
  }

  setTimeout(() => {
    this.router.navigate(['/students']);
  }, 1000);
}
}