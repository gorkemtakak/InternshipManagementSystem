import { Component, OnInit } from '@angular/core';
import { InstutitionAdvisorService } from './instutition.advisor.service';
import { GetFormDetailResponse } from './instutitionAdvisor.RequestResponse';

@Component({
  selector: 'interhsipBook-component',
  templateUrl: './internshipBook.component.html',
  standalone: false,
})
export class InternhsipBookComponent implements OnInit {
  constructor(
    protected instutitionAdvisiorService: InstutitionAdvisorService
  ) {}

  ngOnInit(): void {
    const instutionId = sessionStorage.getItem('userId');

    if (instutionId) {
      this.instutitionAdvisiorService.GetInternshipsByInstutitionId(
        instutionId
      );
      this.instutitionAdvisiorService.getInstutitionAdvisorById(instutionId);
    }
  }

  selectedDetail(detail: GetFormDetailResponse) {
    this.instutitionAdvisiorService.selectedDetail = detail;
  }
}
