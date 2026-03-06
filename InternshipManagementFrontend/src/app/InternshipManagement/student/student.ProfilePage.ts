import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';

@Component({
  selector: 'student-ProfilePage-component',
  templateUrl: './student.ProfilePage.html',
  standalone: false,
})
export class StudentProfilePageComponent implements OnInit {
  constructor(protected studentService: StudentService) {}
  ngOnInit(): void {
    this.getStudentById();
    this.getAdvisorById();
  }

  getStudentById() {
    const studentId = sessionStorage.getItem('userId');

    if (studentId) this.studentService.loginForStudent(studentId);
  }

  getAdvisorById() {
    const studentId = sessionStorage.getItem('userId');
    if (studentId) this.studentService.getAdvisorStudentById(studentId);
  }
}
