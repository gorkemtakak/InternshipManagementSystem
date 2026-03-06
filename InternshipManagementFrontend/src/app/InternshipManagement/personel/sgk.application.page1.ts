import { Component, OnInit } from '@angular/core';
import { PersonelService } from './personel.service';
import { GetInternshipFormResponse } from '../student/student.RequestResponse';

@Component({
  selector: 'sgkApplicationPage1-component',
  templateUrl: './sgk.application.page1.html',
  standalone: false,
})
export class SgkApplicationPage1Component implements OnInit {
  constructor(protected personelService: PersonelService) {}
  ngOnInit(): void {
    this.personelService.GetInternshipForms();
  }

  selectedForm(internshipForm: GetInternshipFormResponse) {
    this.personelService.selectedInternshipForm = internshipForm;
  }
}
