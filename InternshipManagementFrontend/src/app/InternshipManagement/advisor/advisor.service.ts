import { Injectable } from '@angular/core';
import {
  GetForm3Response,
  GetFormDetailResponse,
  GetInternshipFormResponse,
  UpdateInternshipFormStatusRequest,
} from '../student/student.RequestResponse';
import { AdvisorApiService } from './advisor.api.service';
import {
  CreateAnnouncementRequest,
  CreateForm3Request,
  GetAdvisorResponseDto as GetAdvisorResponse,
  GetAnnouncementResponse,
  GetForm4Response,
  GetInstutitionAdvisorByIdResponse,
  GetInternshipResponse,
  GetStudentByAdvisorIdResponse,
  GetStudentByIdResponse,
  UpdateAdvisorRequest,
  UpdateInternshipDetailStatusRequest,
  UpdateInternshipStatusRequest,
} from './advisor.RequestResponse';

@Injectable({ providedIn: 'root' })
export class AdvisorService {
  advisor!: GetAdvisorResponse;
  announcementList!: GetAnnouncementResponse[];
  form3!: GetForm3Response;
  form3ByInternshipId!: GetForm3Response;
  form4ByInternshipId!: GetForm4Response;
  studentList!: GetStudentByAdvisorIdResponse[];
  student!: GetStudentByIdResponse;
  internshipFormList!: GetInternshipFormResponse[];
  internshipList!: GetInternshipResponse[];
  instutitionAdvisor!: GetInstutitionAdvisorByIdResponse;
  selectedInternship!: GetInternshipResponse;
  selectedInternshipDetail!: GetFormDetailResponse;
  selectedInternshipForm!: GetInternshipFormResponse;
  constructor(protected advisorApiService: AdvisorApiService) {}

  createAnnouncement(request: CreateAnnouncementRequest) {
    this.advisorApiService.CreateAnnouncement(request).subscribe();
  }

  createForm3(request: CreateForm3Request) {
    this.advisorApiService.CreateForm3(request).subscribe();
  }

  getAdvisorById(id: string) {
    this.advisorApiService.GetAdvisorById(id).subscribe((res) => {
      this.advisor = res;
    });
  }

  getAnnouncementForAdvisor(id: string) {
    this.advisorApiService.GetAnnouncementForAdvisor(id).subscribe((res) => {
      this.announcementList = res;
    });
  }

  getInstutitionAdvisorById(id: string) {
    this.advisorApiService.GetInstutitionAdvisorById(id).subscribe((res) => {
      this.instutitionAdvisor = res;
    });
  }

  getForm3ById(id: string) {
    this.advisorApiService.GetForm3ById(id).subscribe((res) => {
      this.form3 = res;
    });
  }

  getForm3ByInternshipId(id: string) {
    this.advisorApiService.GetForm3ByInternshipId(id).subscribe((res) => {
      this.form3ByInternshipId = res;
    });
  }

  GetForm4ByInternshipId(id: string) {
    this.advisorApiService.GetForm4ByInternshipId(id).subscribe((res) => {
      this.form4ByInternshipId = res;
    });
  }

  GetInternshipFormListByAdvisorId(id: string) {
    this.advisorApiService
      .GetInternshipFormListByAdvisorId(id)
      .subscribe((res) => {
        this.internshipFormList = res;
      });
  }

  getStudentListByAdvisorId(id: string) {
    this.advisorApiService
      .GetStudentListByAdvisorId(id, 0, 0)
      .subscribe((res) => {
        this.studentList = res;
      });
  }

  updateAdvisors(request: UpdateAdvisorRequest) {
    this.advisorApiService.UpdateAdvisors(request).subscribe();
  }

  UpdateInternshipDetailStatus(request: UpdateInternshipDetailStatusRequest) {
    this.advisorApiService.UpdateInternshipDetailStatus(request).subscribe();
  }

  UpdateFormStatus(request: UpdateInternshipFormStatusRequest) {
    this.advisorApiService.UpdateFormStatus(request).subscribe();
  }

  UpdateInternshipStatus(request: UpdateInternshipStatusRequest) {
    this.advisorApiService.UpdateInternshipStatusRequest(request).subscribe();
  }

  GetInternshipListByAdvisorId(id: string) {
    this.advisorApiService.GetInternshipListByAdvisorId(id).subscribe((res) => {
      this.internshipList = res;
    });
  }

  loginForStudent(studentId: string) {
    return this.advisorApiService
      .loginForStudent(studentId)
      .subscribe((res) => {
        this.student = res;
      });
  }
}
