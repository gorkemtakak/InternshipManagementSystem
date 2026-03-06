import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';
import { CreateInternshipDetailRequest } from './student.RequestResponse';

@Component({
  selector: 'student-InternshipWriting-component',
  templateUrl: './student.InternshipWriting.html',
  standalone: false,
})
export class StudentInternshipWritingComponent implements OnInit {
  title = '';
  description = '';
  constructor(protected studentService: StudentService) {}
  ngOnInit(): void {
    this.getStudentById();
    if (this.studentService.selectedDetail) {
      this.description = this.studentService.selectedDetail.explanation;
      this.title = this.studentService.selectedDetail.dailySubject;
    }
  }

  getStudentById() {
    const studentId = sessionStorage.getItem('userId');

    if (studentId) this.studentService.loginForStudent(studentId);
  }

  createInternshipDetail() {
    debugger;
    const request: CreateInternshipDetailRequest = {
      id: this.studentService.student.id,
      dailySubject: this.title,
      department: this.studentService.student.department,
      explanation: this.description,
      internshipId: this.studentService.selectedInternship.id,
      pageNumber:
        this.studentService.selectedInternship.internshipDetailLength + 1,
    };

    this.studentService.CreateInternshipDetail(request);
  }
}
