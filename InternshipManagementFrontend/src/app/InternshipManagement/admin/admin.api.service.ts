import { Injectable } from '@angular/core';
import { HttpService } from '../Common/http.service';
import {
  CreateAdminRequest,
  CreateAdvisorRequest,
  CreatePersonelRequest,
  CreateStudentRequest,
  GetAdminResponse,
  GetEveryoneForAdmin,
  GetStudentAdvisorAndPersonelCountResponse,
  UpdateAdminRequest,
  UpdateAdvisorRequest,
  UpdatePersonelRequest,
  UpdateStudentRequest,
} from './admin.RequestResponse';
import { Observable, shareReplay } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  constructor(
    private httpService: HttpService,
    private httpClient: HttpClient
  ) {}

  CreateAdmin(request: CreateAdminRequest) {
    return this.httpClient
      .post<CreateAdminRequest>(`https://localhost:44320/api/admins`, request)
      .pipe(shareReplay());
  }

  UpdateAdmin(request: UpdateAdminRequest) {
    return this.httpClient
      .put<UpdateAdminRequest>(`https://localhost:44320/api/admins`, request)
      .pipe(shareReplay());
  }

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

  CreatePersonel(request: CreatePersonelRequest) {
    return this.httpClient
      .post<CreatePersonelRequest>(
        `https://localhost:44320/api/personels`,
        request
      )
      .pipe(shareReplay());
  }

  UpdatePersonel(request: UpdatePersonelRequest) {
    return this.httpClient
      .put<UpdatePersonelRequest>(
        `https://localhost:44320/api/personels`,
        request
      )
      .pipe(shareReplay());
  }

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

  GetStudentAdvisorAndPersonelCount(): Observable<GetStudentAdvisorAndPersonelCountResponse> {
    return this.httpService
      .get<GetStudentAdvisorAndPersonelCountResponse>(
        `https://localhost:44320/api/admins/counts`
      )
      .pipe(shareReplay());
  }

  GetAdminByIdGetAdminById(id: string) {
    return this.httpService
      .get<GetAdminResponse>(
        `https://localhost:44320/api/admins/adminId?id=${id}`
      )
      .pipe(shareReplay());
  }

  GetEveryoneForAdmin() {
    return this.httpService
      .get<GetEveryoneForAdmin[]>(`https://localhost:44320/api/admins/everyone`)
      .pipe(shareReplay());
  }
}
