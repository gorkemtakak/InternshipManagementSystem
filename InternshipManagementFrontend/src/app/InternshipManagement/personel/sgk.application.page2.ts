import { Component, OnInit } from '@angular/core';
import { PersonelService } from './personel.service';
import { AlertService } from '../Common/alert-service/alert.service';

@Component({
  selector: 'sgkApplicationPage2-component',
  templateUrl: './sgk.application.page2.html',
  standalone: false,
})
export class SgkApplicationPage2Component implements OnInit {
  constructor(
    protected personelService: PersonelService,
    private alertService: AlertService
  ) {}
  ngOnInit(): void {}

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
