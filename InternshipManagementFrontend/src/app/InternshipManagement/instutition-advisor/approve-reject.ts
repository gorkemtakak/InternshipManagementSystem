import { Component } from '@angular/core';
import { InstutitionAdvisorService } from './instutition.advisor.service';
import { UpdateInternshipDetailStatusRequest } from './instutitionAdvisor.RequestResponse';

@Component({
  selector: 'approveReject-component',
  templateUrl: './approve-reject.html',
  standalone: false,
})
export class ApproveRejectComponent {
  constructor(
    protected instutitionAdvisiorService: InstutitionAdvisorService
  ) {}

  setStatus(status: number) {
    const request: UpdateInternshipDetailStatusRequest = {
      id: this.instutitionAdvisiorService.selectedDetail.id,
      statusId: status,
    };
    this.instutitionAdvisiorService.updateStatusByPersonel(request);
  }
}
