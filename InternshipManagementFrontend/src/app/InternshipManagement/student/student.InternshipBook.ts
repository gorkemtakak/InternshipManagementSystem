import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';
import { GetInternshipResponse } from '../advisor/advisor.RequestResponse';

@Component({
  selector: 'student-InternshipBook-component',
  templateUrl: './student.InternshipBook.html',
  standalone: false,
})
export class StudentInternshiBookComponent implements OnInit {
  constructor(protected studentService: StudentService) {}
  ngOnInit(): void {
    debugger;
    const studentId = sessionStorage.getItem('userId');

    if (studentId) this.studentService.loginForStudent(studentId);
    if (studentId) this.studentService.GetInternshipsByStudentId(studentId);
  }

  selectInternship(internship: GetInternshipResponse) {
    debugger;
    this.studentService.selectedInternship = internship;
    // this.studentService.GetForm1ByInternshipId(
    //   this.studentService.selectedInternship.id
    // );
    // this.studentService.GetForm2ByInternshipId(
    //   this.studentService.selectedInternship.id
    // );
  }
}
