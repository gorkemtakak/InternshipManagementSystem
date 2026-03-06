import { Injectable } from '@angular/core';
import { AdminApiService } from './admin.api.service';
import {
  CreateAdminRequest,
  CreateAdvisorRequest,
  CreatePersonelRequest,
  CreateStudentRequest,
  GetAdminResponse,
  GetEveryoneForAdmin,
  GetStudentAdvisorAndPersonelCountResponse,
  UpdateAdvisorRequest,
  UpdatePersonelRequest,
  UpdateStudentRequest,
} from './admin.RequestResponse';
import { AlertService } from '../Common/alert-service/alert.service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminService {
  counts!: Observable<GetStudentAdvisorAndPersonelCountResponse>;
  adminInfo!: GetAdminResponse;
  user!: GetEveryoneForAdmin | undefined;
  everyone!: GetEveryoneForAdmin[];
  constructor(
    private adminApiService: AdminApiService,
    private alertService: AlertService
  ) {}

  CreateAdvisors(request: CreateAdvisorRequest) {
    this.adminApiService.CreateAdvisors(request).subscribe((res) => {
      if (res) {
        this.alertService.open({
          type: 'success',
          message: 'Process Completed Successfully',
        });
      }
    });
  }

  UpdateAdvisors(request: UpdateAdvisorRequest) {
    this.adminApiService.UpdateAdvisors(request).subscribe((res) => {
      if (res) {
        this.alertService.open({
          type: 'success',
          message: 'Process Completed Successfully',
        });
      }
    });
  }

  CreateStudent(request: CreateStudentRequest) {
    this.adminApiService.CreateStudent(request).subscribe((res) => {
      if (res) {
        this.alertService.open({
          type: 'success',
          message: 'Process Completed Successfully',
        });
      }
    });
  }

  UpdateStudent(request: UpdateStudentRequest) {
    this.adminApiService.UpdateStudent(request).subscribe((res) => {
      if (res) {
        this.alertService.open({
          type: 'success',
          message: 'Process Completed Successfully',
        });
      }
    });
  }

  CreatePersonel(request: CreatePersonelRequest) {
    this.adminApiService.CreatePersonel(request).subscribe((res) => {
      if (res) {
        this.alertService.open({
          type: 'success',
          message: 'Process Completed Successfully',
        });
      }
    });
  }

  UpdatePersonel(request: UpdatePersonelRequest) {
    this.adminApiService.UpdatePersonel(request).subscribe((res) => {
      if (res) {
        this.alertService.open({
          type: 'success',
          message: 'Process Completed Successfully',
        });
      }
    });
  }

  GetStudentAdvisorAndPersonelCount() {
    this.counts = this.adminApiService.GetStudentAdvisorAndPersonelCount();
  }

  GetAdminByIdGetAdminById(id: string) {
    this.adminApiService.GetAdminByIdGetAdminById(id).subscribe((res) => {
      this.adminInfo = res;
    });
  }

  GetEveryoneForAdmin() {
    this.adminApiService.GetEveryoneForAdmin().subscribe((res) => {
      this.everyone = res;
    });
  }
}
