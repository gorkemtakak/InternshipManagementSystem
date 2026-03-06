import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';
import { CreateForm1Request, Option } from './student.RequestResponse';

@Component({
  selector: 'student-InternshipBookForm1-component',
  templateUrl: './student.InternshipBookForm1.html',
  standalone: false,
})
export class StudentInternshipBookForm1Component implements OnInit {
  options: Option[] = [
    {
      name: 'excellent',
      value: 0,
    },
    {
      name: 'good',
      value: 1,
    },
    {
      name: 'medium',
      value: 2,
    },
    {
      name: 'insufficent',
      value: 3,
    },
  ];

  q1: Option = { name: 'excellent', value: 0 };
  q2: Option = { name: 'excellent', value: 0 };
  q3: Option = { name: 'excellent', value: 0 };
  q4: Option = { name: 'excellent', value: 0 };
  q5: Option = { name: 'excellent', value: 0 };
  q6: Option = { name: 'excellent', value: 0 };
  q7: Option = { name: 'excellent', value: 0 };
  q8: Option = { name: 'excellent', value: 0 };
  q9 = '';
  q10 = '';
  q11 = '';
  q12 = '';
  q13 = '';
  q14 = '';
  q15 = '';

  constructor(protected studentService: StudentService) {}
  ngOnInit(): void {
    this.getStudentById();
  }

  getStudentById() {
    const studentId = sessionStorage.getItem('userId');

    if (studentId) this.studentService.loginForStudent(studentId);
  }

  getForm1ByInternshipId() {
    this.studentService.GetForm1ByInternshipId(
      this.studentService.selectedInternship.id
    );
  }

  createForm1() {
    debugger;
    if (this.studentService.form1) {
      const request: CreateForm1Request = {
        internshipId: this.studentService.selectedInternship.id,
        q1Id: this.q1.value,
        q2Id: this.q2.value,
        q3Id: this.q3.value,
        q4Id: this.q4.value,
        q5Id: this.q5.value,
        q6Id: this.q6.value,
        q7Id: this.q7.value,
        q8Id: this.q8.value,
        q9: this.q9,
        q10: this.q10,
        q11: this.q11,
        q12: this.q12,
        q13: this.q13,
        q14: this.q14,
        q15: this.q15,
        studentId: this.studentService.student.id,
      };
      this.studentService.CreateForm1(request);
    }
  }

  changeQ1(opt: Option) {
    this.q1 = opt;
  }
  changeQ2(opt: Option) {
    this.q2 = opt;
  }
  changeQ3(opt: Option) {
    this.q3 = opt;
  }
  changeQ4(opt: Option) {
    this.q4 = opt;
  }
  changeQ5(opt: Option) {
    this.q5 = opt;
  }
  changeQ6(opt: Option) {
    this.q6 = opt;
  }
  changeQ7(opt: Option) {
    this.q7 = opt;
  }
  changeQ8(opt: Option) {
    this.q8 = opt;
  }
}
