import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { shareReplay } from 'rxjs';
import { HttpService } from '../Common/http.service';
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
  GetFormResponse,
  GetInternshipFormResponse,
  GetStudentByIdResponse,
  UpdateInternshipDetailRequest,
  UpdateInternshipFormRequest,
  UpdateInternshipFormStatusRequest,
  UpdateInternshipFormToDetermineInstutitionRequest,
  UpdateInternshipRequest as UpdateInternshipRequest,
  UpdateStudentRequest,
  UploadImageToFormRequest,
} from './student.RequestResponse';
import { GetInternshipResponse } from '../advisor/advisor.RequestResponse';

@Injectable({ providedIn: 'root' })
export class StudentApiService {
  constructor(
    private httpService: HttpService,
    private httpClient: HttpClient
  ) {}

  CreateStudent(request: CreateStudentRequest) {
    return this.httpClient
      .post<CreateStudentRequest>(
        `https://localhost:44320/api/students`,
        request
      )
      .pipe(shareReplay());
  }
  UpdateStudent(request: UpdateStudentRequest) {
    return this.httpClient
      .put<UpdateStudentRequest>(
        `https://localhost:44320/api/students`,
        request
      )
      .pipe(shareReplay());
  }

  loginForStudent(studentId: string) {
    return this.httpService
      .get<GetStudentByIdResponse>(
        `https://localhost:44320/api/students/studentId?studentId=${studentId}`
      )
      .pipe(shareReplay());
  }

  getAdvisorStudentById(studentId: string) {
    return this.httpService
      .get<GetAdvisorResponseDto>(
        `https://localhost:44320/api/students/advisor?studentId=${studentId}`
      )
      .pipe(shareReplay());
  }

  CreateForm1(request: CreateForm1Request) {
    return this.httpClient
      .post<CreateForm1Request>(`https://localhost:44320/api/form1s`, request)
      .pipe(shareReplay());
  }

  GetForm1ById(id: string) {
    return this.httpService
      .get<GetForm1Response>(`https://localhost:44320/api/form1s/id?id=${id}`)
      .pipe(shareReplay());
  }

  GetForm1ByInternshipId(id: string) {
    return this.httpService
      .get<GetForm1Response>(
        `https://localhost:44320/api/form1s/internshipId?internshipId=${id}`
      )
      .pipe(shareReplay());
  }

  CreateForm2(request: CreateForm2Request) {
    return this.httpClient
      .post<CreateForm2Request>(`https://localhost:44320/api/form2s`, request)
      .pipe(shareReplay());
  }

  GetForm2ById(id: string) {
    return this.httpService
      .get<GetForm2Response>(`https://localhost:44320/api/form2s/id?id=${id}`)
      .pipe(shareReplay());
  }

  GetForm2ByInternshipId(id: string) {
    return this.httpService
      .get<GetForm2Response>(
        `https://localhost:44320/api/form2s/internshipId?internshipId=${id}`
      )
      .pipe(shareReplay());
  }

  CreateForm3(request: CreateForm3Request) {
    return this.httpClient
      .post<CreateForm3Request>(`https://localhost:44320/api/form3s`, request)
      .pipe(shareReplay());
  }

  GetForm3ById(id: string) {
    return this.httpService
      .get<GetForm3Response>(`https://localhost:44320/api/form3s/id?id=${id}`)
      .pipe(shareReplay());
  }

  GetForm3ByInternshipId(id: string) {
    return this.httpService
      .get<GetForm3Response>(
        `https://localhost:44320/api/form3s/internshipId?internshipId=${id}`
      )
      .pipe(shareReplay());
  }

  CreateInternship(request: CreateInternshipRequest) {
    return this.httpClient
      .post<CreateInternshipRequest>(
        `https://localhost:44320/api/internships`,
        request
      )
      .pipe(shareReplay());
  }

  GetInternshipById(id: string) {
    return this.httpService
      .get<GetFormResponse>(`https://localhost:44320/api/internships?id=${id}`)
      .pipe(shareReplay());
  }

  UpdateInternship(request: UpdateInternshipRequest) {
    return this.httpClient
      .put<UpdateInternshipRequest>(
        `https://localhost:44320/api/internships`,
        request
      )
      .pipe(shareReplay());
  }

  GetInternshipDetailById(id: string) {
    return this.httpService
      .get<GetFormDetailResponse>(
        `https://localhost:44320/api/internshipDetails?id=${id}`
      )
      .pipe(shareReplay());
  }

  GetAcceptenceForm() {
    return this.httpService
      .get<any>(`https://localhost:44320/api/internshipForms/acceptenceForm`)
      .pipe(shareReplay());
  }

  CreateInternshipDetail(request: CreateInternshipDetailRequest) {
    return this.httpClient
      .post<CreateInternshipDetailRequest>(
        `https://localhost:44320/api/internshipDetails`,
        request
      )
      .pipe(shareReplay());
  }

  UpdateInternshipDetail(request: UpdateInternshipDetailRequest) {
    return this.httpClient
      .put<UpdateInternshipDetailRequest>(
        `https://localhost:44320/api/internshipDetails`,
        request
      )
      .pipe(shareReplay());
  }

  CreateInternshipForm(request: CreateInternshipFormRequest) {
    return this.httpClient
      .post<CreateInternshipFormRequest>(
        `https://localhost:44320/api/internshipForms`,
        request
      )
      .pipe(shareReplay());
  }

  UpdateInternshipForm(request: UpdateInternshipFormRequest) {
    return this.httpClient
      .put<UpdateInternshipFormRequest>(
        `https://localhost:44320/api/internshipForms`,
        request
      )
      .pipe(shareReplay());
  }

  GetInternshipFormById(id: string) {
    return this.httpService
      .get<GetInternshipFormResponse>(
        `https://localhost:44320/api/internshipForms?id=${id}`
      )
      .pipe(shareReplay());
  }

  GetInternshipFormStudentById(id: string) {
    return this.httpService
      .get<GetInternshipFormResponse>(
        `https://localhost:44320/api/internshipForms/studentId?id=${id}`
      )
      .pipe(shareReplay());
  }

  GetInternshipsByStudentId(id: string) {
    return this.httpService
      .get<GetInternshipResponse[]>(
        `https://localhost:44320/api/internships/studentId?id=${id}`
      )
      .pipe(shareReplay());
  }

  UpdateInternshipFormToDetermineInstutition(
    request: UpdateInternshipFormToDetermineInstutitionRequest
  ) {
    return this.httpClient
      .put<UpdateInternshipFormToDetermineInstutitionRequest>(
        `https://localhost:44320/api/internshipForms/instutition`,
        request
      )
      .pipe(shareReplay());
  }

  UpdateInternshipFormStatus(request: UpdateInternshipFormStatusRequest) {
    return this.httpClient
      .put<UpdateInternshipFormStatusRequest>(
        `https://localhost:44320/api/internshipForms/formStatus`,
        request
      )
      .pipe(shareReplay());
  }

  UploadImageToForm(request: UploadImageToFormRequest) {
    return this.httpClient
      .put<UploadImageToFormRequest>(
        `https://localhost:44320/api/internshipForms/uploadImage`,
        request
      )
      .pipe(shareReplay());
  }

  GetAnnouncementForStudent(id: string) {
    return this.httpService
      .get<GetAnnouncementResponse[]>(
        `https://localhost:44320/api/announcements/student?studentId=${id}`
      )
      .pipe(shareReplay());
  }
}
