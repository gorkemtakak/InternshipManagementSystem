import { Component, OnInit } from '@angular/core';
import { AdvisorService } from './advisor.service';
import { GetInternshipResponse } from './advisor.RequestResponse';

@Component({
  selector: 'advisor-InternshipBookPage1-component',
  templateUrl: './advisor.InternshipBookPage1.html',
  standalone: false,
})
export class AdvisorInternshipBookPage1Component implements OnInit {
  constructor(protected advisorService: AdvisorService) {}
  ngOnInit(): void {
    this.getAdvisorById();
  }

  getAdvisorById() {
    const advisorId = sessionStorage.getItem('userId');

    if (advisorId) {
      this.advisorService.getAdvisorById(advisorId);

      this.advisorService.getStudentListByAdvisorId(advisorId);
      this.advisorService.GetInternshipListByAdvisorId(advisorId);
    }
  }

  selectedInternship(selectedInternship: GetInternshipResponse) {
    this.advisorService.selectedInternship = selectedInternship;
  }
}
