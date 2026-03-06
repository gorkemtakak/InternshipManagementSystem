import { Component, OnInit } from '@angular/core';
import { AdminService } from './admin.service';
import { GetEveryoneForAdmin } from './admin.RequestResponse';

@Component({
  selector: 'admin-UserPage1-component',
  templateUrl: './admin.UserPage1.html',
  standalone: false,
})
export class AdminUserPage1Component implements OnInit {
  constructor(public adminService: AdminService) {}
  ngOnInit(): void {
    this.adminService.GetEveryoneForAdmin();
  }

  setItemToOpenInfo(user: GetEveryoneForAdmin) {
    this.adminService.user = user;
  }

  resetUser() {
    this.adminService.user = undefined;
  }
}
