import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonelOverviewComponent } from './personel.overview.component';
import { PersonelApiService } from './personel.api.service';
import { PersonelService } from './personel.service';
import { SgkApplicationPage1Component } from './sgk.application.page1';
import { SgkApplicationPage2Component } from './sgk.application.page2';
import { SgkApplicationPage3Component } from './sgk.application.page3';
import { PersonelProfileComponent } from './personel.profile';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AlertServiceModule } from '../Common/alert-service/alert-service.module';
import { routes } from '../../app.routes';

@NgModule({
  declarations: [
    PersonelOverviewComponent,
    PersonelProfileComponent,
    SgkApplicationPage1Component,
    SgkApplicationPage2Component,
    SgkApplicationPage3Component,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AlertServiceModule,
    RouterModule.forChild(routes),
    FormsModule,
  ],
  providers: [PersonelApiService, PersonelService],
})
export class PersonelModule {}
