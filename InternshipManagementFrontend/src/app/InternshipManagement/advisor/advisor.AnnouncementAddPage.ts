import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AdvisorService } from './advisor.service';
import { CreateAnnouncementRequest } from './advisor.RequestResponse';

@Component({
  selector: 'advisor-AnnouncementAddPage-component',
  templateUrl: './advisor.AnnouncementAddPage.html',
  standalone: false,
})
export class AdvisorAnnouncementAddPageComponent implements OnInit {
  startDate!: Date;
  endDate!: Date;
  title = '';
  status = true;
  description = '';
  fileName = '';
  documentArray = '';
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef;

  constructor(protected advisorService: AdvisorService) {}
  ngOnInit(): void {
    this.getAdvisorById();
  }

  getAdvisorById() {
    const advisorId = sessionStorage.getItem('userId');

    if (advisorId) {
      this.advisorService.getAdvisorById(advisorId);
    }
  }

  selectStatus() {
    const status = (document.getElementById('ddlViewBy') as HTMLSelectElement)
      .value;
    this.status = status == 'Active' ? true : false;
  }

  uploadFile(event: Event) {
    const target = event.target as HTMLInputElement;
    const files = target.files;

    if (!files || files.length == 0) return;

    if (files && files[0]) {
      const reader = new FileReader();
      reader.readAsDataURL(files[0]);

      reader.onload = () => {
        const data = reader.result as string;

        const parsedData = data.split(',');
        if (!data) return;

        const dataType = data.split(';base64,')[0].split('data:')[1];

        const base64 = parsedData[1];

        const fileName = files[0].name.split('.')[0];
        this.fileName = fileName;
        const documentArray = base64;
        this.documentArray = documentArray;
      };
    }
  }

  createAnnouncement() {
    const createAnnouncementRequest: CreateAnnouncementRequest = {
      advisorId: this.advisorService.advisor.id,
      description: this.description,
      endDate: this.endDate,
      startDate: this.startDate,
      status: this.status,
      title: this.title,
      data: this.documentArray,
    };

    this.advisorService.createAnnouncement(createAnnouncementRequest);
  }
}
