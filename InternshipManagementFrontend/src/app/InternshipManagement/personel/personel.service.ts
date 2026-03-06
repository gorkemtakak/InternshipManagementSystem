import { Injectable } from '@angular/core';
import { PersonelApiService } from './personel.api.service';
import {
  CreateInternshipFormRequest,
  CreatePersonelRequest,
  GetPersonelByIdResponse,
  GetStudentAdvisorWaitingFormCountResponse,
  UpdatePersonelRequest,
} from './personel.RequestResponse';
import { GetInternshipFormResponse } from '../student/student.RequestResponse';

@Injectable({ providedIn: 'root' })
export class PersonelService {
  countsForOverview!: GetStudentAdvisorWaitingFormCountResponse;
  personel!: GetPersonelByIdResponse;
  selectedInternshipForm!: GetInternshipFormResponse;
  internshipForms: GetInternshipFormResponse[] = [];
  constructor(private personelApiService: PersonelApiService) {}

  CreatePersonel(request: CreatePersonelRequest) {
    return this.personelApiService.CreatePersonel(request).subscribe();
  }

  UpdatePersonel(request: UpdatePersonelRequest) {
    return this.personelApiService.UpdatePersonel(request).subscribe();
  }

  GetStudentAdvisorAndPersonelCount() {
    this.personelApiService
      .GetStudentAdvisorAndPersonelCount()
      .subscribe((res) => {
        this.countsForOverview = res;
      });
  }

  GetPersonelById(id: string) {
    this.personelApiService.GetPersonelById(id).subscribe((res) => {
      this.personel = res;
    });
  }

  GetInternshipForms() {
    this.personelApiService.GetInternshipForms().subscribe((res) => {
      this.internshipForms = res;
    });
  }

  CreateInternshipForm(request: CreateInternshipFormRequest) {
    this.personelApiService.CreateInternshipForm(request).subscribe();
  }
}
