import { Component } from '@angular/core';
import { AdvisorService } from './advisor.service';
import { UpdateInternshipFormStatusRequest } from '../student/student.RequestResponse';
import { AlertService } from '../Common/alert-service/alert.service';

@Component({
  selector: 'advisor-formList2-component',
  templateUrl: './FormListPage2.html',
  standalone: false,
})
export class FormListPage2Component {
  rejectReason = '';

  constructor(
    protected advisorService: AdvisorService,
    private alertService: AlertService
  ) {}

  rejectStatus() {
    const updateFormStatusRequest: UpdateInternshipFormStatusRequest = {
      id: this.advisorService.selectedInternshipForm.id,
      statusId: 2,
      rejectReason: this.rejectReason,
    };

    this.advisorService.UpdateFormStatus(updateFormStatusRequest);
  }
  approveStatus() {
    const updateFormStatusRequest: UpdateInternshipFormStatusRequest = {
      id: this.advisorService.selectedInternshipForm.id,
      statusId: 1,
      rejectReason: '',
    };
    this.advisorService.UpdateFormStatus(updateFormStatusRequest);
  }

  async downloadFile(type: string, file: string) {
    debugger;
    if (!file) {
      this.alertService.open({ message: 'No file found', type: 'warning' });
      return;
    }
    const dataURI = 'data:' + type + ';base64,' + file;
    const blob = await (await fetch(dataURI)).blob();
    const url = URL.createObjectURL(blob);
    window.open(url);
  }
}
