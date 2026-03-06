import { Component, OnInit } from '@angular/core';
import { AdvisorService } from './advisor.service';
import { GetFormDetailResponse } from '../student/student.RequestResponse';

@Component({
  selector: 'advisor-InternshipBookPage2-component',
  templateUrl: './advisor.InternshipBookPage2.html',
  standalone: false,
})
export class AdvisorInternshipBookPage2Component implements OnInit {
  constructor(protected advisorService: AdvisorService) {}
  ngOnInit(): void {}

  selectedInternshipDetail(selectedInternshipDetail: GetFormDetailResponse) {
    this.advisorService.selectedInternshipDetail = selectedInternshipDetail;
  }
}
