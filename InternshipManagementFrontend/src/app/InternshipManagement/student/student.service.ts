import { Injectable } from '@angular/core';
import { StudentApiService } from './student.api.service';
import {
  CreateForm1Request,
  CreateForm2Request,
  CreateForm3Request,
  CreateInternshipDetailRequest,
  CreateInternshipFormRequest,
  CreateInternshipRequest,
  CreateStudentRequest,
  GetAdvisorResponseDto,
  GetAnnouncementResponse,
  GetForm1Response,
  GetForm2Response,
  GetForm3Response,
  GetFormDetailResponse,
  GetInternshipFormResponse,
  GetStudentByIdResponse,
  UpdateInternshipFormStatusRequest,
  UpdateInternshipFormToDetermineInstutitionRequest,
  UpdateStudentRequest,
  UploadImageToFormRequest,
} from './student.RequestResponse';
import { GetInternshipResponse } from '../advisor/advisor.RequestResponse';

@Injectable({ providedIn: 'root' })
export class StudentService {
  form1!: GetForm1Response;
  form2!: GetForm2Response;
  form3!: GetForm3Response;
  acceptenceForm = '';
  form1ByInternshipId!: GetForm1Response;
  form2ByInternshipId!: GetForm2Response;
  form3ByInternshipId!: GetForm3Response;
  internship!: GetInternshipFormResponse;
  selectedDetail!: GetFormDetailResponse;
  internshipByStudentId!: GetInternshipFormResponse;
  student!: GetStudentByIdResponse;
  advisor!: GetAdvisorResponseDto;
  announcements: GetAnnouncementResponse[] = [];
  internshipList: GetInternshipResponse[] = [];
  selectedInternship!: GetInternshipResponse;
  constructor(private studentApiService: StudentApiService) {}

  CreateStudent(request: CreateStudentRequest) {
    return this.studentApiService.CreateStudent(request).subscribe();
  }

  UpdateStudent(request: UpdateStudentRequest) {
    return this.studentApiService.UpdateStudent(request).subscribe();
  }

  CreateForm1(request: CreateForm1Request) {
    debugger;
    return this.studentApiService.CreateForm1(request).subscribe();
  }

  CreateInternshipForm(request: CreateInternshipFormRequest) {
    this.studentApiService.CreateInternshipForm(request).subscribe();
  }

  GetForm1ById(id: string) {
    return this.studentApiService.GetForm1ById(id).subscribe((res) => {
      this.form1 = res;
    });
  }

  GetAcceptenceForm() {
    return this.studentApiService.GetAcceptenceForm().subscribe((res) => {
      this.acceptenceForm = res.formImage;
    });
  }

  GetForm1ByInternshipId(id: string) {
    return this.studentApiService
      .GetForm1ByInternshipId(id)
      .subscribe((res) => {
        this.form1ByInternshipId = res;
      });
  }

  CreateForm2(request: CreateForm2Request) {
    return this.studentApiService.CreateForm2(request).subscribe();
  }

  GetForm2ById(id: string) {
    return this.studentApiService.GetForm2ById(id).subscribe((res) => {
      this.form2 = res;
    });
  }

  GetForm2ByInternshipId(id: string) {
    return this.studentApiService
      .GetForm2ByInternshipId(id)
      .subscribe((res) => {
        this.form2ByInternshipId = res;
      });
  }

  CreateForm3(request: CreateForm3Request) {
    return this.studentApiService.CreateForm3(request).subscribe();
  }

  GetForm3ById(id: string) {
    return this.studentApiService.GetForm3ById(id).subscribe((res) => {
      this.form3 = res;
    });
  }

  GetForm3ByInternshipId(id: string) {
    return this.studentApiService
      .GetForm3ByInternshipId(id)
      .subscribe((res) => {
        this.form3ByInternshipId = res;
      });
  }

  CreateInternship(request: CreateInternshipRequest) {
    return this.studentApiService.CreateInternship(request).subscribe();
  }

  CreateInternshipDetail(request: CreateInternshipDetailRequest) {
    return this.studentApiService.CreateInternshipDetail(request).subscribe();
  }

  GetInternshipById(id: string) {
    return this.studentApiService.GetInternshipFormById(id).subscribe((res) => {
      this.internship = res;
    });
  }

  GetInternshipFormStudentById(id: string) {
    return this.studentApiService
      .GetInternshipFormStudentById(id)
      .subscribe((res) => {
        this.internshipByStudentId = res;
      });
  }

  GetInternshipsByStudentId(id: string) {
    return this.studentApiService
      .GetInternshipsByStudentId(id)
      .subscribe((res) => {
        this.internshipList = res;
      });
  }

  UpdateInternshipFormToDetermineInstutition(
    request: UpdateInternshipFormToDetermineInstutitionRequest
  ) {
    return this.studentApiService
      .UpdateInternshipFormToDetermineInstutition(request)
      .subscribe();
  }

  UpdateInternshipFormStatus(request: UpdateInternshipFormStatusRequest) {
    return this.studentApiService
      .UpdateInternshipFormStatus(request)
      .subscribe();
  }

  UploadImageToForm(request: UploadImageToFormRequest) {
    return this.studentApiService.UploadImageToForm(request).subscribe();
  }

  GetAnnouncementForStudent(id: string) {
    return this.studentApiService
      .GetAnnouncementForStudent(id)
      .subscribe((res) => {
        this.announcements = res;
      });
  }

  loginForStudent(studentId: string) {
    return this.studentApiService
      .loginForStudent(studentId)
      .subscribe((res) => {
        this.student = res;
      });
  }

  getAdvisorStudentById(studentId: string) {
    return this.studentApiService
      .getAdvisorStudentById(studentId)
      .subscribe((res) => {
        this.advisor = res;
      });
  }
}
