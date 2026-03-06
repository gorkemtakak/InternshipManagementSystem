import { Component, OnInit } from '@angular/core';
import { AdvisorService } from './advisor.service';

@Component({
  selector: 'advisor-overview-component',
  templateUrl: './advisor.overview.component.html',
  standalone: false,
})
export class AdvisorOverviewComponent implements OnInit {
  constructor(protected advisorService: AdvisorService) {}
  ngOnInit(): void {
    this.getAdvisorById();
  }

  getAdvisorById() {
    const advisorId = sessionStorage.getItem('userId');

    if (advisorId) this.advisorService.getAdvisorById(advisorId);
  }
}
