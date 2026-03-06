import { Injectable } from '@angular/core';
import { HttpService } from '../Common/http.service';
import {
  CreateAdvisorRequest,
  CreateAnnouncementRequest,
  CreateForm3Request,
  GetAdvisorResponseDto,
  GetAnnouncementResponse,
  GetForm3Response,
  GetForm4Response,
  GetInstutitionAdvisorByIdResponse,
  GetInternshipResponse,
  GetStudentByAdvisorIdResponse,
  GetStudentByIdResponse,
  UpdateAdvisorRequest,
  UpdateInternshipDetailStatusRequest,
  UpdateInternshipStatusRequest,
} from './advisor.RequestResponse';
import { shareReplay } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import {
  GetInternshipFormResponse,
  UpdateInternshipFormStatusRequest,
} from '../student/student.RequestResponse';

@Injectable({ providedIn: 'root' })
export class AdvisorApiService {
  constructor(
    private httpService: HttpService,
    private httpClient: HttpClient
  ) {}
  CreateAdvisors(request: CreateAdvisorRequest) {
    return this.httpClient
      .post<CreateAdvisorRequest>(
        `https://localhost:44320/api/advisors`,
        request
      )
      .pipe(shareReplay());
  }

  UpdateAdvisors(request: UpdateAdvisorRequest) {
    return this.httpClient
      .put<UpdateAdvisorRequest>(
        `https://localhost:44320/api/advisors`,
        request
      )
      .pipe(shareReplay());
  }

  UpdateFormStatus(request: UpdateInternshipFormStatusRequest) {
    return this.httpClient
      .put<UpdateInternshipFormStatusRequest>(
        `https://localhost:44320/api/internshipForms/formStatus`,
        request
      )
      .pipe(shareReplay());
  }

  UpdateInternshipDetailStatus(request: UpdateInternshipDetailStatusRequest) {
    return this.httpClient
      .put<UpdateInternshipDetailStatusRequest>(
        `https://localhost:44320/api/internshipDetails/updateStatus`,
        request
      )
      .pipe(shareReplay());
  }

  UpdateInternshipStatusRequest(request: UpdateInternshipStatusRequest) {
    return this.httpClient
      .put<UpdateInternshipStatusRequest>(
        `https://localhost:44320/api/internships/updateInternshipStatus`,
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

  GetInternshipListByAdvisorId(id: string) {
    return this.httpService
      .get<GetInternshipResponse[]>(
        `https://localhost:44320/api/internships/internshipList?id=${id}`
      )
      .pipe(shareReplay());
  }

  GetForm4ByInternshipId(id: string) {
    return this.httpService
      .get<GetForm4Response>(
        `https://localhost:44320/api/form4s/internshipId?internshipId=${id}`
      )
      .pipe(shareReplay());
  }

  GetInstutitionAdvisorById(id: string) {
    return this.httpService
      .get<GetInstutitionAdvisorByIdResponse>(
        `https://localhost:44320/api/instutitionAdivors/instutitionAdvisor?id=${id}`
      )
      .pipe(shareReplay());
  }

  GetStudentListByAdvisorId(advisorId: string, skip: number, take: number) {
    return this.httpService
      .get<GetStudentByAdvisorIdResponse[]>(
        `https://localhost:44320/api/advisors?advisorId=${advisorId}&skip=${skip}&take=${take}`
      )
      .pipe(shareReplay());
  }

  GetAdvisorById(advisorId: string) {
    return this.httpService
      .get<GetAdvisorResponseDto>(
        `https://localhost:44320/api/advisors/advisorId?advisorId=${advisorId}`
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

  CreateAnnouncement(request: CreateAnnouncementRequest) {
    return this.httpClient
      .post<CreateAnnouncementRequest>(
        `https://localhost:44320/api/announcements`,
        request
      )
      .pipe(shareReplay());
  }

  GetAnnouncementForAdvisor(id: string) {
    return this.httpService
      .get<GetAnnouncementResponse[]>(
        `https://localhost:44320/api/announcements/advisorId?advisorId=${id}`
      )
      .pipe(shareReplay());
  }

  GetInternshipFormListByAdvisorId(id: string) {
    return this.httpService
      .get<GetInternshipFormResponse[]>(
        `https://localhost:44320/api/internshipForms/internshipForms?id=${id}`
      )
      .pipe(shareReplay());
  }
}
