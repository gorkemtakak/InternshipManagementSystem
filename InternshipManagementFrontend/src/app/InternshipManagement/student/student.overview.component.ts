import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';

@Component({
  selector: 'student-overview-component',
  templateUrl: './student.overview.component.html',
  standalone: false,
})
export class StudentOverviewComponent implements OnInit {
  constructor(protected studentService: StudentService) {}
  ngOnInit(): void {
    this.getStudentById();
    this.getAdvisorById();
    this.getInternshipFormByStudentId();
  }

  getStudentById() {
    const studentId = sessionStorage.getItem('userId');

    if (studentId) this.studentService.loginForStudent(studentId);
  }

  getAdvisorById() {
    const studentId = sessionStorage.getItem('userId');
    if (studentId) this.studentService.getAdvisorStudentById(studentId);
  }

  getInternshipFormByStudentId() {
    const studentId = sessionStorage.getItem('userId');
    if (studentId) this.studentService.GetInternshipFormStudentById(studentId);
  }
}
