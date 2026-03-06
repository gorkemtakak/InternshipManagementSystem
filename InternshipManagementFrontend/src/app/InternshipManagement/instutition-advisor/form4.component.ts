import { Component, OnInit } from '@angular/core';
import { InstutitionAdvisorService } from './instutition.advisor.service';
import {
  CreateForm4Request,
  Option,
} from './instutitionAdvisor.RequestResponse';

@Component({
  selector: 'form4-component',
  templateUrl: './form4.component.html',
  standalone: false,
})
export class Form4Component implements OnInit {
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
  q9: Option = { name: 'excellent', value: 0 };
  q10: Option = { name: 'excellent', value: 0 };
  generalAssesment = '';
  name = '';
  surname = '';
  email = '';
  title = '';
  phoneNumber = '';
  rejectReason = '';
  constructor(
    protected instutitionAdvisiorService: InstutitionAdvisorService
  ) {}
  ngOnInit(): void {
    const instutionId = sessionStorage.getItem('userId');

    if (instutionId) {
      this.instutitionAdvisiorService.GetInternshipsByInstutitionId(
        instutionId
      );
      this.instutitionAdvisiorService.getInstutitionAdvisorById(instutionId);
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
  changeQ9(opt: Option) {
    this.q9 = opt;
  }
  changeQ10(opt: Option) {
    this.q10 = opt;
  }

  setStatus(status: number) {
    const request: CreateForm4Request = {
      approvalStatusId: status,
      courseCode: this.instutitionAdvisiorService.internship.courseId,
      endDate: this.instutitionAdvisiorService.internship.endDate,
      startDate: this.instutitionAdvisiorService.internship.startDate,
      generalAssesment: this.generalAssesment,
      instutitionPersonEmail: this.email,
      instutitionPersonName: this.name,
      instutitionPersonNumber: this.phoneNumber,
      instutitionPersonPosition: this.title,
      instutitionPersonSurname: this.surname,
      internshipId: this.instutitionAdvisiorService.internship.id,
      q1: this.q1.name,
      q2: this.q2.name,
      q3: this.q3.name,
      q4: this.q4.name,
      q5: this.q5.name,
      q6: this.q6.name,
      q7: this.q7.name,
      q8: this.q8.name,
      q9: this.q9.name,
      q10: this.q10.name,
      rejectReason: this.rejectReason,
      schoolId: this.instutitionAdvisiorService.internship.studentSchoolId,
      studentDepartment: this.instutitionAdvisiorService.internship.department,
      studentEmail: this.instutitionAdvisiorService.internship.studentEmail,
      studentGrade: 0,
      studentId: this.instutitionAdvisiorService.internship.studentId,
      studentName: this.instutitionAdvisiorService.internship.studentName,
      studentSurname: this.instutitionAdvisiorService.internship.studentSurname,
    };
    this.instutitionAdvisiorService.CreateForm4(request);
  }
}
