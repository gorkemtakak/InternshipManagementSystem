import { Component, OnInit } from '@angular/core';
import { AdvisorService } from './advisor.service';
import {
  GetFormDetailResponse,
  UpdateInternshipDetailRequest,
} from '../student/student.RequestResponse';
import { UpdateInternshipDetailStatusRequest } from './advisor.RequestResponse';

@Component({
  selector: 'advisor-InternshipBookPage3-component',
  templateUrl: './advisor.InternshipBookPage3.html',
  standalone: false,
})
export class AdvisorInternshipBookPage3Component implements OnInit {
  description = '';
  title = '';
  pageNumber = 0;

  constructor(protected advisorService: AdvisorService) {}
  ngOnInit(): void {
    debugger;
    this.description = this.advisorService.selectedInternshipDetail.explanation;
    this.title = this.advisorService.selectedInternshipDetail.dailySubject;
    this.pageNumber = this.advisorService.selectedInternshipDetail.pageNumber;
  }

  RejectInternshipDetail() {
    const request: UpdateInternshipDetailStatusRequest = {
      id: this.advisorService.selectedInternshipDetail.id,
      statusId: 3,
    };
    this.advisorService.UpdateInternshipDetailStatus(request);
  }
  ApproveInternshipDetail() {
    const request: UpdateInternshipDetailStatusRequest = {
      id: this.advisorService.selectedInternshipDetail.id,
      statusId: 1,
    };
    this.advisorService.UpdateInternshipDetailStatus(request);
  }

  selectedInternshipDetailNext() {
    this.advisorService.selectedInternshipDetail =
      this.advisorService.selectedInternship.internsipDetailList.find(
        (x) => x.pageNumber == this.pageNumber + 1
      ) ??
      this.advisorService.selectedInternship.internsipDetailList.find(
        (x) => x.pageNumber == this.pageNumber
      ) ??
      ({} as GetFormDetailResponse);

    this.description = this.advisorService.selectedInternshipDetail.explanation;
    this.title = this.advisorService.selectedInternshipDetail.dailySubject;
    this.pageNumber = this.advisorService.selectedInternshipDetail.pageNumber;
  }
  selectedInternshipDetailPrev() {
    this.advisorService.selectedInternshipDetail =
      this.advisorService.selectedInternship.internsipDetailList.find(
        (x) => x.pageNumber == this.pageNumber - 1
      ) ??
      this.advisorService.selectedInternship.internsipDetailList.find(
        (x) => x.pageNumber == this.pageNumber
      ) ??
      ({} as GetFormDetailResponse);

    this.description = this.advisorService.selectedInternshipDetail.explanation;
    this.title = this.advisorService.selectedInternshipDetail.dailySubject;
    this.pageNumber = this.advisorService.selectedInternshipDetail.pageNumber;
  }
}
