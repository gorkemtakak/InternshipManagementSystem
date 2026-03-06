import { Component, OnInit } from '@angular/core';
import { AdvisorService } from './advisor.service';
import { AlertService } from '../Common/alert-service/alert.service';

@Component({
  selector: 'advisor-AnnouncementPage1-component',
  templateUrl: './advisor.AnnouncementPage1.html',
  standalone: false,
})
export class AdvisorAnnouncementPage1Component implements OnInit {
  constructor(
    protected advisorService: AdvisorService,
    private alertService: AlertService
  ) {}
  ngOnInit(): void {
    this.getAdvisorById();
  }

  getAdvisorById() {
    const advisorId = sessionStorage.getItem('userId');

    if (advisorId) {
      this.advisorService.getAdvisorById(advisorId);

      this.advisorService.getStudentListByAdvisorId(advisorId);
      this.advisorService.getAnnouncementForAdvisor(advisorId);
    }
  }

  async downloadFile(type: string, file: string) {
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
