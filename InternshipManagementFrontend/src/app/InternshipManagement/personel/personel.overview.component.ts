import { Component, OnInit } from '@angular/core';
import { PersonelService } from './personel.service';

@Component({
  selector: 'personel-overview-component',
  templateUrl: './personel.overview.component.html',
  standalone: false,
})
export class PersonelOverviewComponent implements OnInit {
  constructor(protected personelServce: PersonelService) {}
  ngOnInit(): void {
    this.personelServce.GetStudentAdvisorAndPersonelCount();
  }
}
