import { Component } from '@angular/core';
import { CreateInternshipFormRequest } from './personel.RequestResponse';
import { PersonelService } from './personel.service';

@Component({
  selector: 'sgkApplicationPage3-component',
  templateUrl: './sgk.application.page3.html',
  standalone: false,
})
export class SgkApplicationPage3Component {
  status = 0;
  name = '';
  surname = '';
  email = '';
  password = '';
  rejectReason = '';
  constructor(private personelService: PersonelService) {}

  setStatus(status: number) {
    this.status = status;

    const request: CreateInternshipFormRequest = {
      id: this.personelService.selectedInternshipForm.id,
      address: this.personelService.selectedInternshipForm.adress ?? '',
      classYear: this.personelService.selectedInternshipForm.classYear,
      companyName:
        this.personelService.selectedInternshipForm.institutionName ?? '',
      courseCode: this.personelService.selectedInternshipForm.courseCode,
      dateCount: this.personelService.selectedInternshipForm.dateCount,
      department: this.personelService.selectedInternshipForm.department,
      email: this.personelService.selectedInternshipForm.authorizedPersonEmail,
      endDate:
        this.personelService.selectedInternshipForm.endDate ?? new Date(),
      faculty: '',
      instutitionName:
        this.personelService.selectedInternshipForm.institutionName ?? '',
      internshipTypeId:
        this.personelService.selectedInternshipForm.internshipTypeId,
      isDependentToParent:
        this.personelService.selectedInternshipForm.isDependentToParent,
      phoneNumber:
        this.personelService.selectedInternshipForm.phoneNumber ?? '',
      studentName: this.personelService.selectedInternshipForm.studentName,
      startDate: this.personelService.selectedInternshipForm.startDate,
      studentIdentityNumber:
        this.personelService.selectedInternshipForm.studentIdentityNumber,
      title:
        this.personelService.selectedInternshipForm.authorizedPersonTitle ?? '',
      name: this.name,
      password: this.password,
      studentId: this.personelService.selectedInternshipForm.studentId,
      studentPhoneNumber:
        this.personelService.selectedInternshipForm.studentPhoneNumber,
      studentSurname:
        this.personelService.selectedInternshipForm.studentSurname,
      surname: this.surname,
      totalNumberOfEmployee: 0,
      authorizedPersonEmail: this.email,
      authorizedPersonTitle:
        this.personelService.selectedInternshipForm.authorizedPersonTitle,
      statusId: this.status,
      rejectReason: this.rejectReason,
    };

    this.personelService.CreateInternshipForm(request);
  }
}
