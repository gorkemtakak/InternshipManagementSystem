import { Component, OnInit } from '@angular/core';
import { PersonelService } from './personel.service';

@Component({
  selector: 'personel-profile-component',
  templateUrl: './personel.profile.html',
  standalone: false,
})
export class PersonelProfileComponent implements OnInit {
  constructor(protected personelService: PersonelService) {}
  ngOnInit(): void {
    const personelId = sessionStorage.getItem('userId');
    if (personelId) this.personelService.GetPersonelById(personelId);
  }
}
