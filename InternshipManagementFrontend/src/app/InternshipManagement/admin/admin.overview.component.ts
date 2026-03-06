import { Component, OnInit } from '@angular/core';
import { AdminService } from './admin.service';
import { Router } from '@angular/router';

@Component({
  selector: 'admin-overview-component',
  templateUrl: './admin.overview.component.html',
  standalone: false,
})
export class AdminOverviewComponent implements OnInit {
  constructor(public adminService: AdminService, private router: Router) {}
  ngOnInit(): void {
    this.adminService.GetStudentAdvisorAndPersonelCount();
  }
  goToPage1() {
    this.router.navigate(['']);
  }
}
