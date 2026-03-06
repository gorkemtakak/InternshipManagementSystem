import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { AdminApiService } from './admin.api.service';
import { AdminOverviewComponent } from './admin.overview.component';
import { AdminProfilePageComponent } from './admin.ProfilePage';
import { AdminService } from './admin.service';
import { AdminUserPage1Component } from './admin.UserPage1';
import { AdminUserPage2Component } from './admin.UserPage2';
import { routes } from '../../app.routes';

@NgModule({
  declarations: [
    AdminOverviewComponent,
    AdminUserPage2Component,
    AdminUserPage1Component,
    AdminProfilePageComponent,
  ],
  imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(routes)],
  providers: [AdminApiService, AdminService],
})
export class AdminModule {
  routes = [
    { path: '', component: AdminOverviewComponent },

    {
      path: 'admin-page1',
      component: AdminUserPage1Component,
    },
    {
      path: 'admin-page2',
      component: AdminUserPage2Component,
    },
    {
      path: 'admin-profile',
      component: AdminProfilePageComponent,
    },
  ];
}
