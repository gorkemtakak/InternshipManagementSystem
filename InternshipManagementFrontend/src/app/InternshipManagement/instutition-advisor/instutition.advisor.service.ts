import { Injectable } from '@angular/core';
import { InstutitionAdvisorApiService } from './instutition.advisor.api.service';
import {
  CreateForm4Request,
  GetFormDetailResponse,
  GetInstutitionAdvisorByIdResponse,
  GetInternshipResponse,
  UpdateInternshipDetailStatusRequest,
} from './instutitionAdvisor.RequestResponse';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class InstutitionAdvisorService {
  internship!: GetInternshipResponse;
  instutitionAdvisor!: GetInstutitionAdvisorByIdResponse;
  selectedDetail!: GetFormDetailResponse;
  constructor(
    private instutitionAdvisorApiService: InstutitionAdvisorApiService,
    private router: Router
  ) {}

  CreateForm4(request: CreateForm4Request) {
    this.instutitionAdvisorApiService.CreateForm4(request).subscribe();
  }

  route(route: string) {
    this.router.navigate([route]);
  }

  GetInternshipsByInstutitionId(id: string) {
    this.instutitionAdvisorApiService
      .GetInternshipsByInstutitionId(id)
      .subscribe((res) => {
        this.internship = res;
      });
  }

  getInstutitionAdvisorById(id: string) {
    this.instutitionAdvisorApiService
      .GetInstutitionAdvisorById(id)
      .subscribe((res) => {
        this.instutitionAdvisor = res;
      });
  }

  updateStatusByPersonel(request: UpdateInternshipDetailStatusRequest) {
    this.instutitionAdvisorApiService
      .UpdateInternshipDetailStatus(request)
      .subscribe();
  }
}
