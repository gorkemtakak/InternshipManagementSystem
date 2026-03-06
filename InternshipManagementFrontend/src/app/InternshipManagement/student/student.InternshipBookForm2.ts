import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';
import { CreateForm2Request } from './student.RequestResponse';

@Component({
  selector: 'student-InternshipBookForm2-component',
  templateUrl: './student.InternshipBookForm2.html',
  standalone: false,
})
export class StudentInternshipBookForm2Component implements OnInit {
  q1 = '';
  constructor(protected studentService: StudentService) {}
  ngOnInit(): void {
    this.getStudentById();
    this.getForm2ByInternshipId();
  }

  getStudentById() {
    const studentId = sessionStorage.getItem('userId');

    if (studentId) this.studentService.loginForStudent(studentId);
  }

  createForm2() {
    const request: CreateForm2Request = {
      description: this.q1,
      internshipId: this.studentService.selectedInternship.id,
      studentId: this.studentService.student.id,
    };
    this.studentService.CreateForm2(request);
  }

  getForm2ByInternshipId() {
    debugger;
    this.studentService.GetForm2ByInternshipId(
      this.studentService.selectedInternship.id
    );
  }
}
