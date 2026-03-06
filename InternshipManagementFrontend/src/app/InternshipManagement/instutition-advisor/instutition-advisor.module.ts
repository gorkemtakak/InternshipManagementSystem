import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { routes } from '../../app.routes';
import { AlertServiceModule } from '../Common/alert-service/alert-service.module';
import { ApproveRejectComponent } from './approve-reject';
import { Form4Component } from './form4.component';
import { InstutitionAdvisorApiService } from './instutition.advisor.api.service';
import { InstutitionAdvisorService } from './instutition.advisor.service';
import { InternhsipBookComponent } from './internshipBook.component';

@NgModule({
  declarations: [
    Form4Component,
    InternhsipBookComponent,
    ApproveRejectComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AlertServiceModule,
    RouterModule.forChild(routes),
    FormsModule,
  ],
  providers: [InstutitionAdvisorApiService, InstutitionAdvisorService],
})
export class InstutitionAdvisorModule {}
