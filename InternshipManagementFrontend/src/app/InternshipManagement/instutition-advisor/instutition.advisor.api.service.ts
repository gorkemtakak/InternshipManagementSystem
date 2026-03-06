import { Injectable } from '@angular/core';
import { HttpService } from '../Common/http.service';
import { shareReplay } from 'rxjs';
import {
  CreateForm4Request,
  CreateInstutitionAdvisorRequest,
  GetForm4Response,
  GetInstutitionAdvisorByIdResponse,
  GetInternshipResponse,
  UpdateInsutitionAdvisorRequest,
  UpdateInternshipDetailStatusRequest,
  UpdateInternshipStatusRequest,
} from './instutitionAdvisor.RequestResponse';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class InstutitionAdvisorApiService {
  constructor(
    private httpService: HttpService,
    private httpClient: HttpClient
  ) {}

  CreateInstutitionAdvisor(request: CreateInstutitionAdvisorRequest) {
    return this.httpService
      .post<object, CreateInstutitionAdvisorRequest>(
        `https://localhost:44320/api/instutitionAdivors`,
        request
      )
      .pipe(shareReplay());
  }

  UpdateInstutitionAdvisor(request: UpdateInsutitionAdvisorRequest) {
    return this.httpClient
      .put<UpdateInsutitionAdvisorRequest>(
        `https://localhost:44320/api/instutitionAdivors`,
        request
      )
      .pipe(shareReplay());
  }

  CreateForm4(request: CreateForm4Request) {
    return this.httpClient
      .post<CreateForm4Request>(`https://localhost:44320/api/form4s`, request)
      .pipe(shareReplay());
  }

  GetForm4ById(id: string) {
    return this.httpService
      .get<GetForm4Response>(`https://localhost:44320/api/form4s/id?id=${id}`)
      .pipe(shareReplay());
  }

  GetForm4ByInternshipId(id: string) {
    return this.httpService
      .get<GetForm4Response>(
        `https://localhost:44320/api/form4s/internshipId?internshipId=${id}`
      )
      .pipe(shareReplay());
  }

  UpdateInternshipStatusRequest(request: UpdateInternshipStatusRequest) {
    return this.httpClient
      .put<UpdateInternshipStatusRequest>(
        `https://localhost:44320/api/internships/updateInternshipStatusByInstution`,
        request
      )
      .pipe(shareReplay());
  }

  GetInternshipsByInstutitionId(id: string) {
    return this.httpService
      .get<GetInternshipResponse>(
        `https://localhost:44320/api/internships/instutionId?id=${id}`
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

  UpdateInternshipDetailStatus(request: UpdateInternshipDetailStatusRequest) {
    return this.httpClient
      .put<UpdateInternshipDetailStatusRequest>(
        `https://localhost:44320/api/internshipDetails/updateStatusByPersonel`,
        request
      )
      .pipe(shareReplay());
  }
}
