import { Component, OnInit } from '@angular/core';
import { AdvisorService } from './advisor.service';

@Component({
  selector: 'advisor-InternshipBookPage5-component',
  templateUrl: './advisor.InternshipBookPage5.html',
  standalone: false,
})
export class AdvisorInternshipBookPage5Component implements OnInit {
  constructor(protected advisorService: AdvisorService) {}
  ngOnInit(): void {
    this.advisorService.GetForm4ByInternshipId(
      this.advisorService.selectedInternship.id
    );
  }
}
