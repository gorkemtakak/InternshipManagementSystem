import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { routes } from '../../app.routes';
import { AlertServiceModule } from '../Common/alert-service/alert-service.module';
import { AdvisorAnnouncementAddPageComponent } from './advisor.AnnouncementAddPage';
import { AdvisorAnnouncementPage1Component } from './advisor.AnnouncementPage1';
import { AdvisorApiService } from './advisor.api.service';
import { AdvisorInternshipBookPage1Component } from './advisor.InternshipBookPage1';
import { AdvisorInternshipBookPage2Component } from './advisor.InternshipBookPage2';
import { AdvisorInternshipBookPage3Component } from './advisor.InternshipBookPage3';
import { AdvisorInternshipBookPage4Component } from './advisor.InternshipBookPage4';
import { AdvisorInternshipBookPage5Component } from './advisor.InternshipBookPage5';
import { AdvisorOverviewComponent } from './advisor.overview.component';
import { AdvisorProfilePageComponent } from './advisor.ProfilePage';
import { AdvisorService } from './advisor.service';
import { FormListPage1Component } from './FormListPage1';
import { FormListPage2Component } from './FormListPage2';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    AdvisorOverviewComponent,
    AdvisorAnnouncementAddPageComponent,
    AdvisorAnnouncementPage1Component,
    AdvisorInternshipBookPage1Component,
    AdvisorInternshipBookPage2Component,
    AdvisorInternshipBookPage3Component,
    AdvisorInternshipBookPage4Component,
    AdvisorInternshipBookPage5Component,
    AdvisorProfilePageComponent,
    FormListPage1Component,
    FormListPage2Component,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AlertServiceModule,
    RouterModule.forChild(routes),
    FormsModule,
  ],
  providers: [AdvisorApiService, AdvisorService],
})
export class AdvisorModule {}
