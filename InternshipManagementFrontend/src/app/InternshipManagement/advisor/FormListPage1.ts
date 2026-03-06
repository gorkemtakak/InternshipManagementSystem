import { Component, OnInit } from '@angular/core';
import { AdvisorService } from './advisor.service';
import { GetInternshipFormResponse } from '../student/student.RequestResponse';

@Component({
  selector: 'advisor-formList1-component',
  templateUrl: './FormListPage1.html',
  standalone: false,
})
export class FormListPage1Component implements OnInit {
  constructor(protected advisorService: AdvisorService) {}
  ngOnInit(): void {
    this.getAdvisorById();
  }

  getAdvisorById() {
    const advisorId = sessionStorage.getItem('userId');

    if (advisorId) {
      this.advisorService.getAdvisorById(advisorId);

      this.advisorService.getStudentListByAdvisorId(advisorId);
      this.advisorService.GetInternshipFormListByAdvisorId(advisorId);
    }
  }

  selectInternshipForm(selectedInternshipForm: GetInternshipFormResponse) {
    this.advisorService.selectedInternshipForm = selectedInternshipForm;
  }
}
