import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  totalStudents = 0;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.totalStudents = this.studentService.getStudents().length;
  }
}