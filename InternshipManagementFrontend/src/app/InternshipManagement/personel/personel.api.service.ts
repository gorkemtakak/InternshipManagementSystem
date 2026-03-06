import { Injectable } from '@angular/core';
import { HttpService } from '../Common/http.service';
import {
  CreateInternshipFormRequest,
  CreatePersonelRequest,
  GetPersonelByIdResponse,
  GetStudentAdvisorWaitingFormCountResponse,
  UpdatePersonelRequest,
} from './personel.RequestResponse';
import { Observable, shareReplay } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { GetInternshipFormResponse } from '../student/student.RequestResponse';

@Injectable({ providedIn: 'root' })
export class PersonelApiService {
  constructor(
    private httpService: HttpService,
    private httpClient: HttpClient
  ) {}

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
      .post<UpdatePersonelRequest>(
        `https://localhost:44320/api/personels`,
        request
      )
      .pipe(shareReplay());
  }

  CreateInternshipForm(request: CreateInternshipFormRequest) {
    return this.httpClient
      .post<UpdatePersonelRequest>(
        `https://localhost:44320/api/internshipForms`,
        request
      )
      .pipe(shareReplay());
  }

  GetStudentAdvisorAndPersonelCount(): Observable<GetStudentAdvisorWaitingFormCountResponse> {
    return this.httpService
      .get<GetStudentAdvisorWaitingFormCountResponse>(
        `https://localhost:44320/api/admins/countsForPersonel`
      )
      .pipe(shareReplay());
  }

  GetPersonelById(id: string) {
    return this.httpService
      .get<GetPersonelByIdResponse>(
        `https://localhost:44320/api/personels/personelInfo?id=${id}`
      )
      .pipe(shareReplay());
  }
  GetInternshipForms() {
    return this.httpService
      .get<GetInternshipFormResponse[]>(
        `https://localhost:44320/api/personels/internshipForms`
      )
      .pipe(shareReplay());
  }
}
