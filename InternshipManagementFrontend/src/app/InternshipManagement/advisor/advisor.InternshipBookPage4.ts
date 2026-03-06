import { Component, OnInit } from '@angular/core';
import {
  CreateForm3Request,
  GetStudentByAdvisorIdResponse,
  Option,
  UpdateInternshipStatusRequest,
} from './advisor.RequestResponse';
import { AdvisorService } from './advisor.service';
import { GetInternshipFormResponse } from '../student/student.RequestResponse';

@Component({
  selector: 'advisor-InternshipBookPage4-component',
  templateUrl: './advisor.InternshipBookPage4.html',
  standalone: false,
})
export class AdvisorInternshipBookPage4Component implements OnInit {
  student!: GetStudentByAdvisorIdResponse;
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
  constructor(protected advisorService: AdvisorService) {}
  relatedForm!: GetInternshipFormResponse | undefined;
  ngOnInit(): void {
    debugger;
    const advisorId = sessionStorage.getItem('userId');

    const student = this.advisorService.studentList.find(
      (x) => x.id == this.advisorService.selectedInternship.studentId
    );
    if (student) this.student = student;

    this.advisorService.getInstutitionAdvisorById(
      this.advisorService.selectedInternship.personelId
    );
    if (advisorId)
      this.advisorService.GetInternshipFormListByAdvisorId(advisorId);
    this.relatedForm = this.advisorService.internshipFormList.find(
      (x) =>
        x.courseCode == this.advisorService.selectedInternship.courseId &&
        x.studentId == this.advisorService.selectedInternship.studentId
    );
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

  rejectForm3() {
    const updateInternshipStatusRequest: UpdateInternshipStatusRequest = {
      id: this.advisorService.selectedInternship.id,
      statusId: 3,
    };
    const createForm3Request: CreateForm3Request = {
      country: '',
      departmentName: this.advisorService.selectedInternship.department,
      email: this.advisorService.instutitionAdvisor.email,
      endDate: this.advisorService.selectedInternship.endDate,
      startDate: this.advisorService.selectedInternship.startDate,
      firmAddress: this.relatedForm?.adress ?? '',
      firmName: this.relatedForm?.institutionName ?? '',
      firmType: '',
      grade: 0,
      internshipId: this.advisorService.selectedInternship.id,
      name: this.advisorService.instutitionAdvisor.instutitionName,
      number: this.relatedForm?.phoneNumber ?? '',
      phone: this.relatedForm?.phoneNumber ?? '',
      position: this.relatedForm?.authorizedPersonTitle ?? '',
      q1Id: this.q1.value,
      q2Id: this.q2.value,
      q3Id: this.q3.value,
      schoolId: this.relatedForm?.studentIdentityNumber ?? 0,
      studentId: this.relatedForm?.studentId ?? '',
      surname: '',
      totalNumberOfEmployee: 0,
    };

    this.advisorService.UpdateInternshipStatus(updateInternshipStatusRequest);

    this.advisorService.createForm3(createForm3Request);
  }
  approveForm3() {
    const updateInternshipStatusRequest: UpdateInternshipStatusRequest = {
      id: this.advisorService.selectedInternship.id,
      statusId: 2,
    };

    const createForm3Request: CreateForm3Request = {
      country: '',
      departmentName: this.student.department,
      email: this.advisorService.instutitionAdvisor.email,
      endDate: this.advisorService.selectedInternship.endDate,
      startDate: this.advisorService.selectedInternship.startDate,
      firmAddress: this.relatedForm?.adress ?? '',
      firmName: this.relatedForm?.institutionName ?? '',
      firmType: '',
      grade: 0,
      internshipId: this.advisorService.selectedInternship.id,
      name: this.advisorService.instutitionAdvisor.instutitionName,
      number: this.relatedForm?.phoneNumber ?? '',
      phone: this.relatedForm?.phoneNumber ?? '',
      position: this.relatedForm?.authorizedPersonTitle ?? '',
      q1Id: this.q1.value,
      q2Id: this.q2.value,
      q3Id: this.q3.value,
      schoolId: this.relatedForm?.studentIdentityNumber ?? 0,
      studentId: this.relatedForm?.studentId ?? '',
      surname: '',
      totalNumberOfEmployee: 0,
    };

    this.advisorService.UpdateInternshipStatus(updateInternshipStatusRequest);
    this.advisorService.createForm3(createForm3Request);
  }
}
