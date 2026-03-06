import { Component, OnInit } from '@angular/core';
import { AdminService } from './admin.service';

@Component({
  selector: 'admin-ProfilePage-component',
  templateUrl: './admin.ProfilePage.html',
  standalone: false,
})
export class AdminProfilePageComponent implements OnInit {
  constructor(public adminService: AdminService) {}
  ngOnInit(): void {
    const adminId = sessionStorage.getItem('userId');
    if (adminId) this.adminService.GetAdminByIdGetAdminById(adminId);
  }
}
